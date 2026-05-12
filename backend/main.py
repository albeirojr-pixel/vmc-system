from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware

from dotenv import load_dotenv
from openai import OpenAI

import os
import json
import shutil



# =========================
# LOAD ENV
# =========================

load_dotenv()



# =========================
# OPENAI CLIENT
# =========================

client = OpenAI(

    api_key=os.getenv(
        "OPENAI_API_KEY"
    )
)



# =========================
# FASTAPI
# =========================

app = FastAPI()



# =========================
# CORS
# =========================

app.add_middleware(

    CORSMiddleware,

    allow_origins=["*"],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],
)



# =========================
# PATHS
# =========================

UPLOAD_FOLDER = "uploads"

DATA_FOLDER = "data"

DATA_FILE = "data/sample.json"



# =========================
# CREATE FOLDERS
# =========================

os.makedirs(
    UPLOAD_FOLDER,
    exist_ok=True
)

os.makedirs(
    DATA_FOLDER,
    exist_ok=True
)



# =========================
# GET MEETINGS
# =========================

@app.get("/meetings")
def get_meetings():

    if not os.path.exists(DATA_FILE):

        return {
            "meetings": []
        }


    try:

        with open(

            DATA_FILE,

            "r",

            encoding="utf-8"

        ) as f:

            data = json.load(f)


        return {
            "meetings": data
        }

    except Exception as e:

        return {

            "meetings": [],

            "error": str(e)
        }



# =========================
# UPLOAD PDF
# =========================

@app.post("/upload-pdf")
async def upload_pdf(

    file: UploadFile = File(...)

):

    try:

        # =========================
        # SAVE PDF
        # =========================

        pdf_path = f"{UPLOAD_FOLDER}/{file.filename}"


        with open(

            pdf_path,

            "wb"

        ) as buffer:

            shutil.copyfileobj(

                file.file,

                buffer
            )



        # =========================
        # UPLOAD TO OPENAI
        # =========================

        uploaded_file = client.files.create(

            file=open(pdf_path, "rb"),

            purpose="assistants"
        )



        # =========================
        # AI PROMPT
        # =========================

        prompt = """
Eres un experto en análisis documental y organización de reuniones de Vida y Ministerio Cristianos.

Voy a proporcionarte un PDF oficial.

Debes:

1. Analizar visualmente el PDF completo.
2. Entender la estructura editorial.
3. Reconstruir correctamente las semanas.
4. Extraer solamente información útil.
5. Devolver EXCLUSIVAMENTE JSON válido.

La estructura debe ser EXACTAMENTE esta:

[
  {
    "week": "",
    "bible_reading": "",
    "opening_song": 0,
    "middle_song": 0,
    "closing_song": 0,
    "assignments": [
      {
        "section": "",
        "number": 0,
        "title": "",
        "duration": 0
      }
    ]
  }
]

Las secciones posibles son:

- TESOROS DE LA BIBLIA
- SEAMOS MEJORES MAESTROS
- NUESTRA VIDA CRISTIANA

IMPORTANTE:

- NO expliques nada.
- NO uses markdown.
- SOLO devuelve JSON válido.
- NO agregues texto antes ni después.
"""



        # =========================
        # OPENAI RESPONSE
        # =========================

        response = client.responses.create(

            model="gpt-4.1",

            input=[

                {
                    "role": "user",

                    "content": [

                        {
                            "type": "input_text",

                            "text": prompt
                        },

                        {
                            "type": "input_file",

                            "file_id": uploaded_file.id
                        }
                    ]
                }
            ]
        )


        # =========================
        # RESPONSE TEXT
        # =========================

        content = response.output_text.strip()


        # REMOVE MARKDOWN

        content = content.replace(
            "```json",
            ""
        )

        content = content.replace(
            "```",
            ""
        )

        content = content.strip()



        # =========================
        # PARSE JSON
        # =========================

        parsed = json.loads(content)



        # =========================
        # SAVE sample.json
        # =========================

        with open(

            DATA_FILE,

            "w",

            encoding="utf-8"

        ) as f:

            json.dump(

                parsed,

                f,

                ensure_ascii=False,

                indent=2
            )



        # =========================
        # SUCCESS RESPONSE
        # =========================

        return {

            "success": True,

            "weeks": len(parsed)
        }



    except Exception as e:

        return {

            "success": False,

            "error": str(e)
        }
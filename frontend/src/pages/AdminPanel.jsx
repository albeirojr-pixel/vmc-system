import { useState } from "react"

function AdminPanel() {

  const [loading, setLoading] =
    useState(false)

  const [message, setMessage] =
    useState("")



  async function uploadPDF(e) {
    console.log("UPLOAD INICIADO")
    const file = e.target.files[0]

    if (!file) return


    const formData = new FormData()

    formData.append("file", file)


    setLoading(true)

    setMessage(
      "Procesando PDF con IA..."
    )


    try {
console.log("ANTES FETCH")
      const response = await fetch(

        "http://127.0.0.1:8000/upload-pdf",

        {
          method: "POST",
          body: formData
        }
      )


      const data =
        await response.json()

console.log("RESPUESTA", data)
      console.log(data)


      if (data.success === true) {

        setMessage(

          `Programación cargada correctamente (${data.weeks} semanas)`
        )


        // REDIRECCIÓN DIRECTA

        setTimeout(() => {

          window.location.href = "/"

        }, 1200)

      }

    } catch (err) {

      console.error(err)

      setMessage(
        "Error procesando PDF"
      )
    }


    setLoading(false)
  }



  return (

    <div
      className="
      min-h-screen
      bg-slate-100
      flex
      items-center
      justify-center
      p-10
      "
    >

      <div
        className="
        bg-white
        rounded-3xl
        shadow-2xl
        p-10
        w-full
        max-w-2xl
        "
      >

        <h1
          className="
          text-5xl
          font-black
          text-teal-800
          "
        >

          Panel Administrativo

        </h1>


        <p
          className="
          mt-4
          text-slate-600
          text-xl
          "
        >

          Suba el PDF oficial para generar automáticamente la programación.

        </p>



        <div className="mt-10">

          <label
            className="
            block
            border-2
            border-dashed
            border-teal-300
            rounded-3xl
            p-14
            text-center
            cursor-pointer
            hover:bg-teal-50
            transition
            "
          >

            <div
              className="
              text-3xl
              font-black
              text-teal-800
              "
            >

              Seleccionar PDF

            </div>


            <div
              className="
              mt-4
              text-slate-500
              text-lg
              "
            >

              Vida y Ministerio Cristianos

            </div>


            <input
              type="file"
              accept="application/pdf"
              className="hidden"
              onChange={uploadPDF}
            />

          </label>

        </div>



        {

          loading

          &&

          <div
            className="
            mt-8
            text-amber-600
            font-black
            text-lg
            "
          >

            Procesando PDF con IA...

          </div>
        }



        {

          message

          &&

          <div
            className="
            mt-8
            text-teal-700
            font-black
            text-lg
            "
          >

            {message}

          </div>
        }

      </div>

    </div>
  )
}

export default AdminPanel
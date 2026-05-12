import {
  useEffect,
  useState
} from "react"



function Settings() {

  const [settings, setSettings] =
    useState({

      congregation:
        "Congregación Los Pinos",

      city:
        "",

      circuit:
        "",

      footer:
        "Jehová ama al dador alegre.",

      logo:
        ""
    })



  useEffect(() => {

    const saved = localStorage.getItem(
      "vmc-settings"
    )


    if (saved) {

      setSettings(
        JSON.parse(saved)
      )
    }

  }, [])



  function updateField(key, value) {

    const updated = {

      ...settings,

      [key]: value
    }


    setSettings(updated)


    localStorage.setItem(

      "vmc-settings",

      JSON.stringify(updated)
    )
  }



  function uploadLogo(e) {

    const file = e.target.files[0]

    if (!file) return


    const reader = new FileReader()


    reader.onload = () => {

      updateField(
        "logo",
        reader.result
      )
    }


    reader.readAsDataURL(file)
  }



  return (

    <div
      className="
      min-h-screen
      bg-slate-100
      p-10
      "
    >

      <div
        className="
        max-w-4xl
        mx-auto
        bg-white
        rounded-3xl
        shadow-2xl
        p-10
        "
      >

        <h1
          className="
          text-5xl
          font-black
          text-teal-800
          "
        >

          Configuración de Congregación

        </h1>



        <div className="mt-10 space-y-8">

          {/* CONGREGACION */}

          <div>

            <label
              className="
              block
              text-lg
              font-bold
              mb-2
              "
            >

              Nombre congregación

            </label>


            <input

              type="text"

              value={settings.congregation}

              onChange={(e) =>

                updateField(
                  "congregation",
                  e.target.value
                )
              }

              className="
              w-full
              border
              border-slate-300
              rounded-2xl
              p-4
              "
            />

          </div>



          {/* CIUDAD */}

          <div>

            <label
              className="
              block
              text-lg
              font-bold
              mb-2
              "
            >

              Ciudad

            </label>


            <input

              type="text"

              value={settings.city}

              onChange={(e) =>

                updateField(
                  "city",
                  e.target.value
                )
              }

              className="
              w-full
              border
              border-slate-300
              rounded-2xl
              p-4
              "
            />

          </div>



          

        </div>

      </div>

    </div>
  )
}

export default Settings
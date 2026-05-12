import {
  useEffect,
  useState
} from "react"

import defaultParticipants from "../data/defaultParticipants"



export default function Participants() {

  const [participants, setParticipants] =
    useState([])



  useEffect(() => {

    const saved =

      localStorage.getItem(
        "participants"
      )


    if (saved) {

      setParticipants(
        JSON.parse(saved)
      )

    } else {

      setParticipants(
        defaultParticipants
      )
    }

  }, [])



  function save(updated) {

    setParticipants(updated)


    localStorage.setItem(

      "participants",

      JSON.stringify(updated)
    )
  }



  function addParticipant() {

    const updated = [

      ...participants,

      {
        name: "",
        gender: "male",
        baptized: false,
        appointed: false
      }
    ]


    save(updated)
  }



  function updateField(
    index,
    key,
    value
  ) {

    const updated = [...participants]


    updated[index][key] = value


    save(updated)
  }



  function removeParticipant(index) {

    const updated =

      participants.filter(

        (_, i) => i !== index
      )


    save(updated)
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
        max-w-7xl
        mx-auto
        bg-white
        rounded-3xl
        shadow-2xl
        p-10
        "
      >

        <div
          className="
          flex
          justify-between
          items-center
          mb-10
          "
        >

          <div>

            <h1
              className="
              text-5xl
              font-black
              text-teal-800
              "
            >

              Participantes

            </h1>


            <div
              className="
              mt-2
              text-slate-500
              "
            >

              Administración de participantes

            </div>

          </div>



          <button

            onClick={addParticipant}

            className="
            bg-teal-700
            hover:bg-teal-800
            text-white
            px-6
            py-3
            rounded-2xl
            font-black
            "
          >

            + Agregar

          </button>

        </div>



        <div
          className="
          overflow-auto
          border
          border-slate-200
          rounded-2xl
          "
        >

          <table className="w-full">

            <thead>

              <tr
                className="
                bg-slate-100
                text-left
                "
              >

                <th className="p-4">
                  Nombre
                </th>

                <th className="p-4">
                  Sexo
                </th>

                <th className="p-4">
                  Bautizado
                </th>

                <th className="p-4">
                  Nombrado
                </th>

                <th className="p-4">
                </th>

              </tr>

            </thead>



            <tbody>

              {

                participants.map(

                  (
                    participant,
                    index
                  ) => (

                    <tr
                      key={index}
                      className="border-t"
                    >

                      <td className="p-3">

                        <input

                          type="text"

                          value={participant.name}

                          onChange={(e) =>

                            updateField(

                              index,

                              "name",

                              e.target.value
                            )
                          }

                          className="
                          w-full
                          border
                          border-slate-300
                          rounded-xl
                          p-2
                          "
                        />

                      </td>



                      <td className="p-3">

                        <select

                          value={participant.gender}

                          onChange={(e) =>

                            updateField(

                              index,

                              "gender",

                              e.target.value
                            )
                          }

                          className="
                          border
                          border-slate-300
                          rounded-xl
                          p-2
                          "
                        >

                          <option value="male">
                            Varón
                          </option>

                          <option value="female">
                            Mujer
                          </option>

                        </select>

                      </td>



                      <td className="p-3">

                        <input

                          type="checkbox"

                          checked={participant.baptized}

                          onChange={(e) =>

                            updateField(

                              index,

                              "baptized",

                              e.target.checked
                            )
                          }
                        />

                      </td>



                      <td className="p-3">

                        <input

                          type="checkbox"

                          checked={participant.appointed}

                          onChange={(e) =>

                            updateField(

                              index,

                              "appointed",

                              e.target.checked
                            )
                          }
                        />

                      </td>



                      <td className="p-3">

                        <button

                          onClick={() =>

                            removeParticipant(index)
                          }

                          className="
                          bg-red-500
                          hover:bg-red-600
                          text-white
                          px-4
                          py-2
                          rounded-xl
                          font-bold
                          "
                        >

                          Eliminar

                        </button>

                      </td>

                    </tr>
                  )
                )
              }

            </tbody>

          </table>

        </div>

      </div>

    </div>
  )
}
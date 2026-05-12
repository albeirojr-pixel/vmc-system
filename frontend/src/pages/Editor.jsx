import {
  useEffect,
  useState
} from "react"



export default function Editor() {

  const [meetings, setMeetings] =
    useState([])

  const [participants, setParticipants] =
    useState([])



  useEffect(() => {

    loadMeetings()

    loadParticipants()

  }, [])



  function loadMeetings() {

    const saved =

      localStorage.getItem(
        "finalSchedule"
      )


    if (saved) {

      const parsed =
        JSON.parse(saved)


      // NORMALIZAR LABEL/TITLE

      const normalized =

        parsed.map(meeting => ({

          ...meeting,

          assignments:

            meeting.assignments?.map(
              assignment => ({

                ...assignment,

                title:

                  assignment.title
                  ||
                  assignment.label
                  ||
                  ""
              })
            ) || []
        }))


      setMeetings(normalized)
    }
  }



  function loadParticipants() {

    const saved =

      localStorage.getItem(
        "participants"
      )


    if (saved) {

      setParticipants(
        JSON.parse(saved)
      )
    }
  }



  function saveMeetings(updated) {

    setMeetings(updated)


    localStorage.setItem(

      "finalSchedule",

      JSON.stringify(updated)
    )
  }



  function updateMeetingField(
    meetingIndex,
    field,
    value
  ) {

    const updated =
      [...meetings]


    updated[meetingIndex][field] =
      value


    saveMeetings(updated)
  }



  function updateAssignmentField(
    meetingIndex,
    assignmentIndex,
    field,
    value
  ) {

    const updated =
      [...meetings]


    updated[meetingIndex]
      .assignments[
        assignmentIndex
      ][field] = value


    saveMeetings(updated)
  }



  function getParticipantsByRule(
    assignment
  ) {

    const title =
      assignment.title
        ?.toLowerCase() || ""



    if (

      assignment.section ===
      "NUESTRA VIDA CRISTIANA"

    ) {

      return participants.filter(

        p =>

          p.gender === "male"

          &&

          p.baptized

          &&

          p.appointed
      )
    }



    if (

      assignment.section ===
      "TESOROS DE LA BIBLIA"

      &&

      (
        assignment.number === 1
        ||
        assignment.number === 2
      )

    ) {

      return participants.filter(

        p =>

          p.gender === "male"

          &&

          p.baptized

          &&

          p.appointed
      )
    }



    if (

      assignment.section ===
      "TESOROS DE LA BIBLIA"

      &&

      assignment.number === 3

    ) {

      return participants.filter(

        p =>
          p.gender === "male"
      )
    }



    if (

      title.includes(
        "discurso"
      )

    ) {

      return participants.filter(

        p =>

          p.gender === "male"

          &&

          p.baptized
      )
    }



    return participants
  }



  return (

    <div
      className="
      min-h-screen
      bg-slate-100
      p-8
      "
    >

      <div
        className="
        max-w-7xl
        mx-auto
        "
      >

        <div
          className="
          flex
          justify-between
          items-center
          mb-8
          "
        >

          <div>

            <div
              className="
              text-5xl
              font-black
              text-teal-800
              "
            >

              Editor

            </div>


            <div
              className="
              mt-2
              text-slate-500
              "
            >

              Asignación de participantes

            </div>

          </div>



          <button

            onClick={() =>
              window.open(
                "/print",
                "_blank"
              )
            }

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

            Vista Impresión

          </button>

        </div>



        {

          meetings.map(

            (
              meeting,
              meetingIndex
            ) => (

              <div

                key={meetingIndex}

                className="
                bg-white
                rounded-3xl
                shadow-xl
                p-8
                mb-8
                "
              >

                <div>

                  <div
                    className="
                    text-3xl
                    font-black
                    text-teal-800
                    "
                  >

                    {meeting.week}

                  </div>


                  <div
                    className="
                    mt-1
                    text-slate-500
                    "
                  >

                    {meeting.bible_reading}

                  </div>

                </div>



                <div
                  className="
                  grid
                  grid-cols-2
                  gap-6
                  mt-8
                  "
                >

                  <div>

                    <div
                      className="
                      text-sm
                      font-bold
                      mb-2
                      "
                    >

                      Presidente

                    </div>


                    <select

                      value={
                        meeting.president || ""
                      }

                      onChange={(e) =>

                        updateMeetingField(

                          meetingIndex,

                          "president",

                          e.target.value
                        )
                      }

                      className="
                      w-full
                      border
                      border-slate-300
                      rounded-xl
                      p-3
                      "
                    >

                      <option value="">
                        Seleccionar
                      </option>

                      {

                        participants

                          .filter(

                            p =>

                              p.gender === "male"

                              &&

                              p.baptized

                              &&

                              p.appointed
                          )

                          .map(

                            (
                              participant,
                              i
                            ) => (

                              <option
                                key={i}
                                value={participant.name}
                              >

                                {participant.name}

                              </option>
                            )
                          )
                      }

                    </select>

                  </div>



                  <div>

                    <div
                      className="
                      text-sm
                      font-bold
                      mb-2
                      "
                    >

                      Oración Inicial

                    </div>


                    <select

                      value={
                        meeting.opening_prayer || ""
                      }

                      onChange={(e) =>

                        updateMeetingField(

                          meetingIndex,

                          "opening_prayer",

                          e.target.value
                        )
                      }

                      className="
                      w-full
                      border
                      border-slate-300
                      rounded-xl
                      p-3
                      "
                    >

                      <option value="">
                        Seleccionar
                      </option>

                      {

                        participants

                          .filter(

                            p =>

                              p.gender === "male"

                              &&

                              p.baptized
                          )

                          .map(

                            (
                              participant,
                              i
                            ) => (

                              <option
                                key={i}
                                value={participant.name}
                              >

                                {participant.name}

                              </option>
                            )
                          )
                      }

                    </select>

                  </div>

                </div>



                <div className="mt-10">

                  {

                    meeting.assignments?.map(

                      (
                        assignment,
                        assignmentIndex
                      ) => (

                        <div

                          key={assignmentIndex}

                          className="
                          border
                          border-slate-200
                          rounded-2xl
                          p-5
                          mb-5
                          "
                        >

                          <div
                            className="
                            flex
                            justify-between
                            items-start
                            gap-4
                            flex-wrap
                            "
                          >

                            <div className="flex-1 min-w-0">

                              <div
                                className="
                                text-xs
                                uppercase
                                text-slate-500
                                font-bold
                                "
                              >

                                {assignment.section}

                              </div>


                              <div
                                className="
                                mt-1
                                text-lg
                                font-black
                                break-words
                                leading-snug
                                "
                              >

                                {assignment.number}.
                                {" "}
                                {
                                  assignment.title
                                }

                              </div>

                            </div>



                            <div
                              className="
                              text-slate-500
                              font-bold
                              whitespace-nowrap
                              "
                            >

                              {assignment.duration} min

                            </div>

                          </div>



                          <div
                            className="
                            grid
                            grid-cols-2
                            gap-4
                            mt-5
                            "
                          >

                            <div>

                              <div
                                className="
                                text-sm
                                font-bold
                                mb-2
                                "
                              >

                                Encargado

                              </div>


                              <select

                                value={
                                  assignment.assigned || ""
                                }

                                onChange={(e) =>

                                  updateAssignmentField(

                                    meetingIndex,

                                    assignmentIndex,

                                    "assigned",

                                    e.target.value
                                  )
                                }

                                className="
                                w-full
                                border
                                border-slate-300
                                rounded-xl
                                p-3
                                "
                              >

                                <option value="">
                                  Seleccionar
                                </option>

                                {

                                  getParticipantsByRule(
                                    assignment
                                  ).map(

                                    (
                                      participant,
                                      i
                                    ) => (

                                      <option
                                        key={i}
                                        value={participant.name}
                                      >

                                        {participant.name}

                                      </option>
                                    )
                                  )
                                }

                              </select>

                            </div>



                            {

                              assignment.section ===
                              "SEAMOS MEJORES MAESTROS"

                              &&

                              !assignment.title
                                ?.toLowerCase()
                                ?.includes(
                                  "discurso"
                                )

                              &&

                              <div>

                                <div
                                  className="
                                  text-sm
                                  font-bold
                                  mb-2
                                  "
                                >

                                  Ayudante

                                </div>


                                <select

                                  value={
                                    assignment.assistant || ""
                                  }

                                  onChange={(e) =>

                                    updateAssignmentField(

                                      meetingIndex,

                                      assignmentIndex,

                                      "assistant",

                                      e.target.value
                                    )
                                  }

                                  className="
                                  w-full
                                  border
                                  border-slate-300
                                  rounded-xl
                                  p-3
                                  "
                                >

                                  <option value="">
                                    Seleccionar
                                  </option>

                                  {

                                    participants.map(

                                      (
                                        participant,
                                        i
                                      ) => (

                                        <option
                                          key={i}
                                          value={participant.name}
                                        >

                                          {participant.name}

                                        </option>
                                      )
                                    )
                                  }

                                </select>

                              </div>
                            }

                          </div>

                        </div>
                      )
                    )
                  }

                </div>



                <div className="mt-8">

                  <div
                    className="
                    text-sm
                    font-bold
                    mb-2
                    "
                  >

                    Oración Final

                  </div>


                  <select

                    value={
                      meeting.closing_prayer || ""
                    }

                    onChange={(e) =>

                      updateMeetingField(

                        meetingIndex,

                        "closing_prayer",

                        e.target.value
                      )
                    }

                    className="
                    w-full
                    border
                    border-slate-300
                    rounded-xl
                    p-3
                    "
                  >

                    <option value="">
                      Seleccionar
                    </option>

                    {

                      participants

                        .filter(

                          p =>

                            p.gender === "male"

                            &&

                            p.baptized
                        )

                        .map(

                          (
                            participant,
                            i
                          ) => (

                            <option
                              key={i}
                              value={participant.name}
                            >

                              {participant.name}

                            </option>
                          )
                        )
                    }

                  </select>

                </div>

              </div>
            )
          )
        }

      </div>

    </div>
  )
}
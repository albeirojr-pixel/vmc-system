import {
  useEffect,
  useState
} from "react"



function sectionColor(section) {

  if (
    section ===
    "TESOROS DE LA BIBLIA"
  ) {

    return {
      text: "text-cyan-700",
      border: "border-cyan-700",
      icon: "💎"
    }
  }


  if (
    section ===
    "SEAMOS MEJORES MAESTROS"
  ) {

    return {
      text: "text-amber-700",
      border: "border-amber-700",
      icon: "🌾"
    }
  }


  return {
    text: "text-red-700",
    border: "border-red-700",
    icon: "🐂"
  }
}



function AssignmentLine({

  assignment

}) {

  return (

    <div
      className="
      mb-2
      "
    >

      <div
        className="
        text-[12px]
        font-semibold
        text-slate-800
        leading-tight
        "
      >

        {assignment.label}

        <span
          className="
          text-slate-500
          font-medium
          "
        >

          {" "}
          ({assignment.duration})

        </span>

      </div>


      <div
        className="
        mt-[1px]
        ml-3
        text-[11px]
        text-slate-700
        min-h-[14px]
        leading-tight
        "
      >

        {assignment.assigned || " "}

      </div>


      {

        assignment.assistant

        &&

        <div
          className="
          ml-3
          text-[11px]
          text-slate-700
          min-h-[14px]
          leading-tight
          "
        >

          {assignment.assistant}

        </div>
      }

    </div>
  )
}



function Section({

  title,
  song,
  assignments

}) {

  const colors =
    sectionColor(title)


  return (

    <div className="mt-2">

      {/* SECTION HEADER */}

      <div
        className={`
        flex
        justify-between
        items-end
        border-b
        pb-[2px]
        mb-2
        ${colors.border}
        `}
      >

        <div
          className={`
          flex
          items-center
          gap-1
          font-black
          text-[13px]
          ${colors.text}
          `}
        >

          <div className="text-[14px]">

            {colors.icon}

          </div>

          <div>

            {title}

          </div>

        </div>


        {

          song

          &&

          <div
            className={`
            text-[11px]
            font-bold
            ${colors.text}
            `}
          >

            Canción {song}

          </div>
        }

      </div>


      {/* ASSIGNMENTS */}

      <div>

        {

          assignments.map(

            (assignment, index) => (

              <AssignmentLine

                key={index}

                assignment={assignment}

              />
            )
          )
        }

      </div>

    </div>
  )
}



function PrintWeek({

  meeting

}) {

  const treasures =

    meeting.assignments.filter(

      (a) =>

        a.section ===
        "TESOROS DE LA BIBLIA"
    )


  const masters =

    meeting.assignments.filter(

      (a) =>

        a.section ===
        "SEAMOS MEJORES MAESTROS"
    )


  const christianLife =

    meeting.assignments.filter(

      (a) =>

        a.section ===
        "NUESTRA VIDA CRISTIANA"
    )



  return (

    <div
      className="
      h-full
      flex
      flex-col
      "
    >

      {/* WEEK HEADER */}

      <div
        className="
        bg-teal-800
        text-white
        rounded-t-xl
        px-4
        py-2
        flex
        justify-between
        items-center
        "
      >

        <div
          className="
          font-black
          text-[13px]
          "
        >

          {meeting.week}

        </div>


        <div
          className="
          text-[12px]
          font-semibold
          "
        >

          {meeting.bible_reading}

        </div>

      </div>



      {/* BODY */}

      <div
        className="
        border-x
        border-b
        border-slate-300
        rounded-b-xl
        px-4
        py-3
        flex-1
        "
      >

        {/* PRESIDENTE */}

        <div
          className="
          text-[11px]
          mb-3
          leading-tight
          "
        >

          <div className="flex gap-2">

            <span className="font-bold">

              Presidente

            </span>

            <span>

              {meeting.president || " "}

            </span>

          </div>


          <div className="flex gap-2">

            <span className="font-bold">

              Oración inicial

            </span>

            <span>

              {meeting.opening_prayer || " "}

            </span>

          </div>

        </div>



        {/* TESOROS */}

        <Section

          title="TESOROS DE LA BIBLIA"

          song={meeting.opening_song}

          assignments={treasures}

        />


        {/* MAESTROS */}

        <Section

          title="SEAMOS MEJORES MAESTROS"

          assignments={masters}

        />


        {/* VIDA CRISTIANA */}

        <Section

          title="NUESTRA VIDA CRISTIANA"

          song={meeting.middle_song}

          assignments={christianLife}

        />


        {/* FOOTER */}

        <div
          className="
          mt-3
          text-[11px]
          leading-tight
          "
        >

          <div
            className="
            text-teal-700
            font-black
            "
          >

            Palabras de conclusión y canción {meeting.closing_song}

          </div>


          <div className="mt-[2px]">

            <span className="font-bold">

              Oración conclusión

            </span>

            {" "}

            {meeting.closing_prayer || " "}

          </div>

        </div>

      </div>

    </div>
  )
}



function PrintView() {

  const [meetings, setMeetings] =
  useState([])

  const [settings, setSettings] =
  useState(null)



  useEffect(() => {

    const saved =

      localStorage.getItem(
        "finalSchedule"
      )


    if (saved) {

      setMeetings(
        JSON.parse(saved)
      )
    }



    const savedSettings =

      localStorage.getItem(
        "vmc-settings"
      )


    if (savedSettings) {

      setSettings(

        JSON.parse(savedSettings)
      )
    }

  }, [])



  function groupedMeetings() {

    const groups = []


    for (

      let i = 0;

      i < meetings.length;

      i += 2

    ) {

      groups.push(

        meetings.slice(i, i + 2)
      )
    }


    return groups
  }



  return (

    <div className="bg-slate-300 min-h-screen py-4">

      {/* BUTTONS */}

      <div
        className="
        max-w-[1200px]
        mx-auto
        mb-4
        flex
        justify-end
        print:hidden
        "
      >

        <button

          onClick={() =>
            window.print()
          }

          className="
          bg-teal-700
          hover:bg-teal-800
          text-white
          px-5
          py-2
          rounded-xl
          font-bold
          shadow-lg
          "
        >

          Imprimir / Guardar PDF

        </button>

      </div>



      {/* PAGES */}

      <div className="space-y-4">

        {

          groupedMeetings().map(

            (page, pageIndex) => (

              <div

                key={pageIndex}

                className="
                page
                bg-white
                mx-auto
                shadow-2xl
                w-[215.9mm]
                h-[279.4mm]
                p-[6mm]
                overflow-hidden
                print:shadow-none
                print:m-0
                "
              >

                {/* MAIN HEADER */}

                <div
                  className="
                  border
                  border-slate-200
                  rounded-2xl
                  p-4
                  mb-4
                  bg-gradient-to-r
                  from-slate-50
                  to-white
                  "
                >

                  <div
                    className="
                    flex
                    justify-between
                    items-start
                    "
                  >

                    <div>

                      <div
                        className="
                        text-[34px]
                        font-black
                        text-teal-800
                        leading-none
                        "
                      >

                        Reunión de entre semana

                      </div>


                      <div
                        className="
                        text-[20px]
                        text-teal-700
                        font-semibold
                        mt-1
                        "
                      >

                        Vida y Ministerio Cristianos

                      </div>


                      <div
                        className="
                        text-[8px]
                        tracking-[3px]
                        uppercase
                        text-teal-700
                        mt-2
                        font-bold
                        "
                      >

                        Guía de actividades para la reunión

                      </div>

                    </div>



                    <div
                      className="
                      bg-white
                      border
                      border-slate-200
                      rounded-2xl
                      px-4
                      py-2
                      text-[18px]
                      font-black
                      text-teal-800
                      shadow-sm
                      "
                    >

                      {
                        settings?.congregation
                        || "Congregación Los Pinos"
                      }

                    </div>

                  </div>

                </div>



                {/* TWO WEEKS */}

                <div
                  className="
                  grid
                  grid-cols-2
                  gap-2
                  "
                >

                  {

                    page.map(

                      (meeting, index) => (

                        <PrintWeek

                          key={index}

                          meeting={meeting}

                        />
                      )
                    )
                  }

                </div>

              </div>
            )
          )
        }

      </div>



      {/* PRINT CSS */}

      <style>

        {`

          @media print {

            @page {

              size: Letter portrait;
              margin: 0;
            }

            html,
            body {

              width: 215.9mm;
              height: 279.4mm;

              margin: 0 !important;
              padding: 0 !important;

              background: white !important;
            }

            body {

              -webkit-print-color-adjust: exact !important;
              print-color-adjust: exact !important;
            }

            .page {

              width: 215.9mm;
              height: 279.4mm;

              margin: 0 !important;
              padding: 6mm !important;

              overflow: hidden !important;

              page-break-after: always;

              box-shadow: none !important;
              border: none !important;
            }

            button {

              display: none !important;
            }

          }
        `}

      </style>

    </div>
  )
}

export default PrintView
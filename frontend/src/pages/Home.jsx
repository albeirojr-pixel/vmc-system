import {
  Link
} from "react-router-dom"



function Card({

  title,
  description,
  color,
  to,
  icon

}) {

  return (

    <Link

      to={to}

      className={`
      rounded-3xl
      p-8
      text-white
      shadow-2xl
      hover:scale-[1.02]
      transition
      duration-300
      ${color}
      `}
    >

      <div className="text-5xl">

        {icon}

      </div>


      <div
        className="
        mt-6
        text-3xl
        font-black
        "
      >

        {title}

      </div>


      <div
        className="
        mt-3
        text-white/90
        leading-relaxed
        "
      >

        {description}

      </div>

    </Link>
  )
}



function Home() {

  return (

    <div
      className="
      min-h-screen
      bg-slate-100
      p-10
      "
    >

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}

        <div
          className="
          mb-10
          "
        >

          <div
            className="
            text-6xl
            font-black
            text-teal-800
            leading-none
            "
          >

            VMC System

          </div>


          <div
            className="
            mt-4
            text-2xl
            text-slate-600
            "
          >

            Administrador de Vida y Ministerio Cristianos

          </div>

        </div>



        {/* GRID */}

        <div
          className="
          grid
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-3
          gap-8
          "
        >

          <Card
            title="Editor"
            description="Asignación inteligente de participantes y edición de reuniones."
            color="bg-gradient-to-br from-cyan-700 to-teal-800"
            to="/editor"
            icon="📝"
          />


          <Card
            title="Panel Administrativo"
            description="Suba el PDF oficial para generar automáticamente la programación con IA."
            color="bg-gradient-to-br from-indigo-700 to-blue-800"
            to="/admin"
            icon="🤖"
          />


          <Card
            title="Participantes"
            description="Administre participantes, bautizados y nombrados."
            color="bg-gradient-to-br from-emerald-700 to-green-800"
            to="/participants"
            icon="👥"
          />


          <Card
            title="Configuración"
            description="Cambie nombre de congregación y opciones globales."
            color="bg-gradient-to-br from-amber-600 to-orange-700"
            to="/settings"
            icon="⚙️"
          />


          <Card
            title="Vista de Impresión"
            description="Imprima o exporte las hojas oficiales."
            color="bg-gradient-to-br from-rose-700 to-red-800"
            to="/print"
            icon="🖨️"
          />

        </div>

      </div>

    </div>
  )
}

export default Home
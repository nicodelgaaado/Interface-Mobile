export default function Sidebar() {
  return (
    <aside className="hidden lg:flex flex-col w-[260px] bg-black p-4 gap-4">

      {/* Biblioteca */}

      <div className="bg-neutral-900 p-4 rounded-lg flex justify-between items-center">

        <h2 className="font-semibold">
          Tu biblioteca
        </h2>

        <button className="bg-neutral-800 px-3 py-1 rounded-full text-sm">
          + Crear
        </button>

      </div>

      {/* Crear playlist */}

      <div className="bg-neutral-900 p-4 rounded-lg">

        <h3 className="font-semibold">
          Crea tu primera lista
        </h3>

        <p className="text-sm text-neutral-400 mt-2">
          Es muy fácil, y te echaremos una mano.
        </p>

        <button className="mt-3 bg-white text-black px-4 py-1 rounded-full text-sm">
          Crear lista
        </button>

      </div>

      {/* Podcasts */}

      <div className="bg-neutral-900 p-4 rounded-lg">

        <h3 className="font-semibold">
          Encuentra pódcasts que quieras seguir
        </h3>

        <p className="text-sm text-neutral-400 mt-2">
          Te avisaremos cuando salgan nuevos episodios
        </p>

        <button className="mt-3 bg-white text-black px-4 py-1 rounded-full text-sm">
          Explorar podcasts
        </button>

      </div>

      {/* Links legales */}

      <div className="text-xs text-neutral-400 mt-auto space-y-2">

        <p>Legal</p>
        <p>Centro de seguridad y privacidad</p>
        <p>Política de privacidad</p>
        <p>Cookies</p>
        <p>Accesibilidad</p>

      </div>

    </aside>
  )
}
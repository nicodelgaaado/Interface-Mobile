"use client"

import { Home, Search } from "lucide-react"

export default function Topbar() {

  return (

    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">

      {/* Left */}

      <div className="flex items-center gap-3">

        <div className="bg-neutral-800 p-2 rounded-full">
          <Home size={18} />
        </div>

        <div className="flex items-center bg-neutral-800 px-4 py-2 rounded-full w-full max-w-md">

          <Search size={18} className="text-neutral-400"/>

          <input
            placeholder="¿Qué quieres reproducir?"
            className="bg-transparent outline-none ml-3 text-sm w-full"
          />

        </div>

      </div>

      {/* Right */}

      <div className="flex items-center gap-6 text-sm">

        <span className="hidden md:block">Premium</span>
        <span className="hidden md:block">Asistencia</span>
        <span className="hidden md:block">Descargar</span>

        <span className="text-neutral-400">
          Registrarte
        </span>

        <button className="bg-white text-black px-4 py-2 rounded-full font-semibold">
          Iniciar sesión
        </button>

      </div>

    </div>

  )
}
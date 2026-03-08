export default function FooterBanner() {

  return (

    <div className="fixed bottom-0 left-0 w-full bg-gradient-to-r from-purple-500 to-blue-500 p-4 flex flex-col md:flex-row justify-between items-center gap-3">

      <div>

        <p className="text-sm font-semibold">
          Muestra de Spotify
        </p>

        <p className="text-xs">
          Regístrate para disfrutar de canciones y podcasts sin límites, con anuncios ocasionales.
        </p>

      </div>

      <button className="bg-white text-black px-6 py-2 rounded-full font-semibold">
        Registrarte gratis
      </button>

    </div>

  )

}
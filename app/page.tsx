import Sidebar from "../components/Sidebar"
import Topbar from "../components/Topbar"
import SongCard from "../components/SongCard"
import ArtistCard from "../components/ArtistCard"
import FooterBanner from "../components/FooterBanner"

export default function Home() {

  return (

    <main className="flex bg-black text-white min-h-screen">

      <Sidebar/>

      <div className="flex-1 p-4 sm:p-6">

        <Topbar/>

        {/* Trending songs */}

        <div className="flex justify-between items-center mb-4">

          <h2 className="text-xl sm:text-2xl font-bold">
            Canciones en tendencia
          </h2>

          <span className="text-sm text-neutral-400">
            Mostrar todos
          </span>

        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 mb-10">

          <SongCard image="playlist1.png" title="El AchanTAdo" artist="Juliana Velasquez"/>
          <SongCard image="playlist2.png" title="Todo Lo Fue" artist="Lenin Ramírez"/>
          <SongCard image="playlist3.png" title="MVLAN" artist="Yovngchimi"/>
          <SongCard image="playlist4.png" title="Amárame" artist="Mon Laferte"/>
          <SongCard image="playlist5.png" title="Ozono" artist="Luister La Voz"/>
          <SongCard image="playlist6.png" title="EL PADRINO" artist="Feid"/>

        </div>

        {/* Artists */}

        <div className="flex justify-between items-center mb-4">

          <h2 className="text-xl sm:text-2xl font-bold">
            Artistas populares
          </h2>

          <span className="text-sm text-neutral-400">
            Mostrar todos
          </span>

        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-6">

          <ArtistCard image="artist1.png" name="Bad Bunny"/>
          <ArtistCard image="artist2.png" name="Maluma"/>
          <ArtistCard image="artist3.png" name="Don Omar"/>
          <ArtistCard image="artist4.png" name="Rauw Alejandro"/>
          <ArtistCard image="artist5.png" name="Arcángel"/>
          <ArtistCard image="artist6.png" name="Daddy Yankee"/>

        </div>

      </div>

      <FooterBanner/>

    </main>

  )

}
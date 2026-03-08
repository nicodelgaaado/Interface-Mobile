type SongCardProps = {
  image: string
  title: string
  artist: string
}

export default function SongCard({ image, title, artist }: SongCardProps) {
  return (
    <div className="bg-neutral-900 p-3 rounded-lg hover:bg-neutral-800 transition cursor-pointer">

      <img
        src={`/images/${image}`}
        alt={title}
        className="rounded-md mb-3 w-full"
      />

      <h3 className="text-sm font-semibold">
        {title}
      </h3>

      <p className="text-xs text-neutral-400 mt-1">
        {artist}
      </p>

    </div>
  )
}
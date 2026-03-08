type ArtistCardProps = {
  image: string
  name: string
}

export default function ArtistCard({ image, name }: ArtistCardProps) {
  return (
    <div className="text-center cursor-pointer hover:opacity-90 transition">

      <img
        src={`/images/${image}`}
        alt={name}
        className="w-full aspect-square object-cover rounded-full mb-3"
      />

      <p className="text-sm font-semibold">
        {name}
      </p>

      <span className="text-xs text-neutral-400">
        Artista
      </span>

    </div>
  )
}
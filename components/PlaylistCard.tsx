type PlaylistCardProps = {
  image: string
  title: string
  description: string
}

export default function PlaylistCard({ image, title, description }: PlaylistCardProps) {
  return (
    <div className="bg-neutral-900 p-4 rounded-lg hover:bg-neutral-800 transition cursor-pointer">

      <img
        src={`/images/${image}`}
        alt={title}
        className="rounded-md mb-3 w-full"
      />

      <h3 className="font-semibold text-sm">
        {title}
      </h3>

      <p className="text-xs text-neutral-400 mt-1">
        {description}
      </p>

    </div>
  )
}
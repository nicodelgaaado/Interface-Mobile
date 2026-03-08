export default function MiniPlayer() {
  return (
    <div className="fixed bottom-0 left-0 w-full bg-black border-t border-neutral-800 p-3 flex items-center justify-between text-sm">

      <div className="flex items-center gap-3">

        <img
          src="/images/playlist1.png"
          className="w-10 h-10 rounded"
        />

        <div>
          <p>PASIÓN Y SEXO</p>
          <span className="text-neutral-400 text-xs">
            Kris R.
          </span>
        </div>

      </div>

      <div className="text-neutral-400">
        ▶
      </div>

    </div>
  )
}
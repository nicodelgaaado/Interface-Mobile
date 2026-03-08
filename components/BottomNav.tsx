type ButtonNavProps = {
  icon: React.ReactNode
}

export default function ButtonNav({ icon }: ButtonNavProps) {
  return (
    <button className="bg-neutral-800 p-2 rounded-full hover:bg-neutral-700 transition">
      {icon}
    </button>
  )
}
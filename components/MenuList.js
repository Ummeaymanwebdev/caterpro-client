export default function MenuList({ menu }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {menu.map((m, i) => (
        <div key={i} className="card-box flex h-full items-center gap-4 p-3">
          {m.image
            ? <img src={m.image} alt={m.name} className="size-20 shrink-0 rounded-full object-cover" />
            : <span className="grid size-20 shrink-0 place-items-center rounded-full bg-base-200 font-display text-2xl">{m.name[0]}</span>}
          <div>
            <p className="eyebrow">{m.category}</p>
            <p className="font-display text-lg">{m.name}</p>
            <p className="text-sm opacity-70">{m.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

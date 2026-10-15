export function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className="bullet-list mt-4">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

const flavors = [
  { name: "Uva", color: "bg-power-purple" },
  { name: "Pina", color: "bg-power-yellow text-ink" },
  { name: "Fresa", color: "bg-power-red" },
  { name: "Limon", color: "bg-power-green text-ink" },
];

interface FlavorPillsProps {
  className?: string;
}

/** Pildoras de sabores frutales del mix PowerGoms. */
export default function FlavorPills({ className = "" }: FlavorPillsProps) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {flavors.map((flavor) => (
        <li
          key={flavor.name}
          className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide text-white ${flavor.color}`}
        >
          {flavor.name}
        </li>
      ))}
    </ul>
  );
}

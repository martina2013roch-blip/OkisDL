export interface ChipOption {
  id: string;
  label: string;
}

interface ChipGroupProps {
  label: string;
  options: ChipOption[];
  selected: string[];
  onToggle: (id: string) => void;
}

/** Botones de selección. Usan aria-pressed para que el teclado y los lectores sepan qué está elegido. */
export function ChipGroup({ label, options, selected, onToggle }: ChipGroupProps) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => {
        const active = selected.includes(option.id);
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={active}
            onClick={() => onToggle(option.id)}
            className={active ? 'chip chip-active' : 'chip'}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

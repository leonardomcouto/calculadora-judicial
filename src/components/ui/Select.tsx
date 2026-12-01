interface Option {
  label: string;

  value: string;
}

interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;

  options: Option[];
}

export function Select({
  label,
  options,
  ...props
}: SelectProps) {
  return (
    <div className="flex flex-col gap-1">

      {label && (
        <label className="text-sm font-medium">
          {label}
        </label>
      )}

      <select
        className="
          border
          rounded
          px-3
          py-2
        "
        {...props}
      >
        {options.map(
          option => (
            <option
              key={option.value}
              value={option.value}
            >
              {option.label}
            </option>
          )
        )}
      </select>

    </div>
  );
}
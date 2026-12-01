import { HelpTooltip } from "./HelpTooltip";

interface Props {
  label: string;

  help?: string;
}

export function FormLabel({
  label,
  help
}: Props) {
  return (
    <div
      className="
        flex
        items-center
        gap-1
        mb-1
      "
    >
      <span
        className="
          text-sm
          font-medium
        "
      >
        {label}
      </span>

      {help && (
        <HelpTooltip
          text={help}
        />
      )}
    </div>
  );
}
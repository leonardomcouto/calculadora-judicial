"use client";

import { useState } from "react";

interface Props {
  text: string;
}

export function HelpTooltip({
  text
}: Props) {
  const [
    open,
    setOpen
  ] = useState(false);

  return (
    <div className="relative inline-block">

      <button
        type="button"
        onClick={() =>
          setOpen(
            !open
          )
        }
        className="
          ml-1
          rounded-full
          bg-blue-600
          text-white
          w-5
          h-5
          text-xs
        "
      >
        ?
      </button>

      {open && (
        <div
          className="
            absolute
            z-50
            mt-2
            w-64
            p-3
            bg-white
            border
            rounded
            shadow-lg
            text-sm
          "
        >
          {text}
        </div>
      )}

    </div>
  );
}
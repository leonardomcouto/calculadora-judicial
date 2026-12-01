"use client";

import { Select } from "@/components/ui/Select";
import { Checkbox } from "@/components/ui/Checkbox";
import { Input } from "@/components/ui/Input";

export function CriteriosForm() {
  return (
    <section
      className="
        border
        rounded
        bg-white
        p-4
      "
    >
      <h2
        className="
          text-xl
          font-bold
          mb-4
        "
      >
        Critérios
      </h2>

      <div
        className="
          grid
          md:grid-cols-2
          gap-4
        "
      >
        <Select
          label="Índice"
          options={[
            {
              label:
                "IPCA-E",
              value:
                "IPCA-E"
            },
            {
              label:
                "INPC",
              value:
                "INPC"
            },
            {
              label:
                "TR",
              value:
                "TR"
            }
          ]}
        />

        <Input
          label="Juros (% a.m.)"
        />
      </div>

      <div className="mt-4">
        <Checkbox
          checked={false}
          onChange={() => {}}
          label="Atualizar pagamentos até a data-base"
        />
      </div>

    </section>
  );
}
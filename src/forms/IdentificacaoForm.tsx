"use client";

import { Input } from "@/components/ui/Input";
import { FormLabel } from "@/components/ui/FormLabel";

export function IdentificacaoForm() {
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
        Identificação
      </h2>

      <div
        className="
          grid
          md:grid-cols-2
          gap-4
        "
      >
        <div>
          <FormLabel
            label="Número do Processo"
            help="Número único do processo judicial."
          />

          <Input />
        </div>

        <div>
          <FormLabel
            label="Data-base"
            help="Data final utilizada no cálculo."
          />

          <Input
            type="date"
          />
        </div>

        <div>
          <FormLabel
            label="Autor"
          />

          <Input />
        </div>

        <div>
          <FormLabel
            label="Réu"
          />

          <Input />
        </div>
      </div>
    </section>
  );
}
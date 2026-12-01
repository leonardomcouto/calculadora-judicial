"use client";

import { Input } from "@/components/ui/Input";
import { FormLabel } from "@/components/ui/FormLabel";

import {
  useCalculoForm
} from "@/hooks/use-calculo-form";

export function IdentificacaoForm() {
  const {
    calculo,
    atualizarIdentificacao
  } = useCalculoForm();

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

          <Input
            value={
              calculo.identificacao.numeroProcesso
            }
            onChange={e =>
              atualizarIdentificacao(
                "numeroProcesso",
                e.target.value
              )
            }
          />
        </div>

        <div>
          <FormLabel
            label="Data-base"
            help="Data final utilizada no cálculo."
          />

          <Input
            type="date"
            value={
              calculo.identificacao.dataBase
            }
            onChange={e =>
              atualizarIdentificacao(
                "dataBase",
                e.target.value
              )
            }
          />
        </div>

        <div>
          <FormLabel
            label="Autor"
            help="Parte credora."
          />

          <Input
            value={
              calculo.identificacao.autor
            }
            onChange={e =>
              atualizarIdentificacao(
                "autor",
                e.target.value
              )
            }
          />
        </div>

        <div>
          <FormLabel
            label="Réu"
            help="Parte devedora."
          />

          <Input
            value={
              calculo.identificacao.reu
            }
            onChange={e =>
              atualizarIdentificacao(
                "reu",
                e.target.value
              )
            }
          />
        </div>

      </div>

    </section>
  );
}
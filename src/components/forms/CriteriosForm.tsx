"use client";

import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Checkbox } from "@/components/ui/Checkbox";
import { FormLabel } from "@/components/ui/FormLabel";

import {
  useCalculoForm
} from "@/hooks/use-calculo-form";

export function CriteriosForm() {
  const {
    calculo,
    atualizarCriterio
  } = useCalculoForm();

  function atualizarIndice(
    valor: string
  ) {
    atualizarCriterio(
      "indiceCorrecao",
      valor
    );
  }

  function atualizarPagamentos(
    valor: boolean
  ) {
    atualizarCriterio(
      "atualizarPagamentos",
      valor
    );
  }

  function atualizarTaxaJurosMoratorios(
    valor: string
  ) {
    atualizarCriterio(
      "jurosMoratorios",
      {
        ...calculo.criterios
          .jurosMoratorios,

        taxa: valor
      }
    );
  }

  function atualizarTaxaJurosCompensatorios(
    valor: string
  ) {
    atualizarCriterio(
      "jurosCompensatorios",
      {
        ...calculo.criterios
          .jurosCompensatorios,

        taxa: valor
      }
    );
  }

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
        Critérios de Cálculo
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
            label="Índice de Correção"
            help="Índice econômico utilizado para atualização monetária."
          />

          <Select
            value={
              calculo.criterios
                .indiceCorrecao
            }
            onChange={e =>
              atualizarIndice(
                e.target.value
              )
            }
            options={[
              {
                label:
                  "IPCA-E",
                value:
                  "IPCA-E"
              },

              {
                label:
                  "IPCA",
                value:
                  "IPCA"
              },

              {
                label:
                  "INPC",
                value:
                  "INPC"
              },

              {
                label:
                  "IGP-M",
                value:
                  "IGP-M"
              },

              {
                label:
                  "TR",
                value:
                  "TR"
              },

              {
                label:
                  "SELIC",
                value:
                  "SELIC"
              },

              {
                label:
                  "TJSP/TJMG (INPC/IPCA-15 [Lei 14.905])",
                value:
                  "TJSP_TJMG"
              }
            ]}
          />
        </div>

        <div>
          <FormLabel
            label="Juros Moratórios (% ao mês)"
            help="Taxa aplicada aos juros moratórios."
          />

          <Input
            value={
              calculo.criterios
                .jurosMoratorios
                .taxa
            }
            onChange={e =>
              atualizarTaxaJurosMoratorios(
                e.target.value
              )
            }
          />
        </div>

        <div>
          <FormLabel
            label="Juros Compensatórios (% ao mês)"
            help="Taxa aplicada aos juros compensatórios."
          />

          <Input
            value={
              calculo.criterios
                .jurosCompensatorios
                .taxa
            }
            onChange={e =>
              atualizarTaxaJurosCompensatorios(
                e.target.value
              )
            }
          />
        </div>

      </div>

      <div className="mt-4">

        <Checkbox
          checked={
            calculo.criterios
              .atualizarPagamentos
          }
          onChange={
            atualizarPagamentos
          }
          label="Atualizar pagamentos até a data-base"
        />

      </div>

    </section>
  );
}
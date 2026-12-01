"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Checkbox } from "@/components/ui/Checkbox";
import { Select } from "@/components/ui/Select";

import {
  useCalculoForm
} from "@/hooks/use-calculo-form";

export function CustasDespesasForm() {
  const {
    calculo,

    adicionarCustaDespesa,

    atualizarCustaDespesa,

    removerCustaDespesa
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
      <div
        className="
          flex
          justify-between
          items-center
          mb-4
        "
      >
        <h2
          className="
            text-xl
            font-bold
          "
        >
          Custas e Despesas
        </h2>

        <div className="flex gap-2">

          <Button
            onClick={() =>
              adicionarCustaDespesa(
                "custa"
              )
            }
          >
            Nova Custa
          </Button>

          <Button
            onClick={() =>
              adicionarCustaDespesa(
                "despesa"
              )
            }
          >
            Nova Despesa
          </Button>

        </div>

      </div>

      {calculo.custasDespesas
        .length === 0 && (
        <div
          className="
            text-sm
            text-gray-500
          "
        >
          Nenhum item informado.
        </div>
      )}

      <div className="space-y-4">

        {calculo.custasDespesas.map(
          item => (
            <div
              key={item.id}
              className="
                border
                rounded
                p-4
              "
            >
              <div
                className="
                  grid
                  md:grid-cols-5
                  gap-4
                "
              >
                <Select
                  label="Tipo"

                  value={
                    item.tipo
                  }

                  options={[
                    {
                      label:
                        "Custa",

                      value:
                        "custa"
                    },

                    {
                      label:
                        "Despesa",

                      value:
                        "despesa"
                    }
                  ]}

                  onChange={e =>
                    atualizarCustaDespesa(
                      item.id,
                      "tipo",
                      e.target.value
                    )
                  }
                />

                <Input
                  label="Data"

                  type="date"

                  value={
                    item.data
                  }

                  onChange={e =>
                    atualizarCustaDespesa(
                      item.id,
                      "data",
                      e.target.value
                    )
                  }
                />

                <Input
                  label="Descrição"

                  value={
                    item.descricao
                  }

                  onChange={e =>
                    atualizarCustaDespesa(
                      item.id,
                      "descricao",
                      e.target.value
                    )
                  }
                />

                <Input
                  label="Valor"

                  value={
                    item.valorOriginal
                  }

                  onChange={e =>
                    atualizarCustaDespesa(
                      item.id,
                      "valorOriginal",
                      e.target.value
                    )
                  }
                />

                <div
                  className="
                    flex
                    items-end
                  "
                >
                  <Checkbox
                    checked={
                      item.aplicarJuros
                    }

                    onChange={(
                      checked
                    ) =>
                      atualizarCustaDespesa(
                        item.id,
                        "aplicarJuros",
                        checked
                      )
                    }

                    label="Aplicar Juros"
                  />
                </div>

              </div>

              <div
                className="
                  mt-4
                  flex
                  justify-end
                "
              >
                <Button
                  variant="danger"

                  onClick={() =>
                    removerCustaDespesa(
                      item.id
                    )
                  }
                >
                  Remover
                </Button>
              </div>

            </div>
          )
        )}

      </div>

    </section>
  );
}
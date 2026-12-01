"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";

import {
  useCalculoForm
} from "@/hooks/use-calculo-form";

export function PagamentosForm() {
  const {
    calculo,
    adicionarPagamento,
    atualizarPagamento,
    removerPagamento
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
          Pagamentos e Abatimentos
        </h2>

        <Button
          onClick={
            adicionarPagamento
          }
        >
          Adicionar Pagamento
        </Button>
      </div>

      {calculo.pagamentos
        .length === 0 && (
        <div
          className="
            text-sm
            text-gray-500
          "
        >
          Nenhum pagamento informado.
        </div>
      )}

      <div
        className="
          space-y-4
        "
      >
        {calculo.pagamentos.map(
          pagamento => (
            <div
              key={
                pagamento.id
              }
              className="
                border
                rounded
                p-4
              "
            >
              <div
                className="
                  grid
                  md:grid-cols-4
                  gap-4
                "
              >
                <Select
                  label="Tipo"

                  value={
                    pagamento.tipo
                  }

                  options={[
                    {
                      label:
                        "Pagamento",

                      value:
                        "pagamento"
                    },

                    {
                      label:
                        "Depósito Judicial",

                      value:
                        "deposito_judicial"
                    },

                    {
                      label:
                        "Compensação",

                      value:
                        "compensacao"
                    },

                    {
                      label:
                        "Abatimento",

                      value:
                        "abatimento"
                    }
                  ]}

                  onChange={e =>
                    atualizarPagamento(
                      pagamento.id,
                      "tipo",
                      e.target.value
                    )
                  }
                />

                <Input
                  label="Data"

                  type="date"

                  value={
                    pagamento.data
                  }

                  onChange={e =>
                    atualizarPagamento(
                      pagamento.id,
                      "data",
                      e.target.value
                    )
                  }
                />

                <Input
                  label="Descrição"

                  value={
                    pagamento.descricao
                  }

                  onChange={e =>
                    atualizarPagamento(
                      pagamento.id,
                      "descricao",
                      e.target.value
                    )
                  }
                />

                <Input
                  label="Valor"

                  value={
                    pagamento.valorOriginal
                  }

                  onChange={e =>
                    atualizarPagamento(
                      pagamento.id,
                      "valorOriginal",
                      e.target.value
                    )
                  }
                />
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
                    removerPagamento(
                      pagamento.id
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
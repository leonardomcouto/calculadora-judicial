"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

import {
  useCalculoForm
} from "@/hooks/use-calculo-form";

export function DebitosForm() {
  const {
    calculo,
    adicionarDebito,
    atualizarDebito,
    removerDebito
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
          Débitos
        </h2>

        <Button
          onClick={
            adicionarDebito
          }
        >
          Adicionar Débito
        </Button>
      </div>

      <div className="space-y-4">

        {calculo.debitos.length === 0 && (
          <div
            className="
              text-sm
              text-gray-500
            "
          >
            Nenhum débito informado.
          </div>
        )}

        {calculo.debitos.map(
          debito => (
            <div
              key={debito.id}
              className="
                border
                rounded
                p-4
              "
            >
              <div
                className="
                  grid
                  md:grid-cols-3
                  gap-4
                "
              >
                <Input
                  type="date"
                  label="Vencimento"
                  value={
                    debito.vencimento
                  }
                  onChange={e =>
                    atualizarDebito(
                      debito.id,
                      "vencimento",
                      e.target.value
                    )
                  }
                />

                <Input
                  label="Descrição"
                  value={
                    debito.descricao
                  }
                  onChange={e =>
                    atualizarDebito(
                      debito.id,
                      "descricao",
                      e.target.value
                    )
                  }
                />

                <Input
                  label="Valor Original"
                  value={
                    debito.valorOriginal
                  }
                  onChange={e =>
                    atualizarDebito(
                      debito.id,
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
                    removerDebito(
                      debito.id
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
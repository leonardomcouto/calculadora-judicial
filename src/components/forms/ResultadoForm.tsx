"use client";

import {
  useCalculoForm
} from "@/hooks/use-calculo-form";

import {
  formatCurrency
} from "@/utils/currency";

export function ResultadoForm() {
  const {
    calculo
  } = useCalculoForm();

  const resultado =
    calculo.resultado;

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
        Resultado do Cálculo
      </h2>

      <div className="space-y-2">

        <div>
          Principal:
          {" "}
          {formatCurrency(
            resultado.principal
          )}
        </div>

        <div>
          Correção Monetária:
          {" "}
          {formatCurrency(
            resultado.correcaoMonetaria
          )}
        </div>

        <div>
          Juros Moratórios:
          {" "}
          {formatCurrency(
            resultado.jurosMoratorios
          )}
        </div>

        <div>
          Juros Compensatórios:
          {" "}
          {formatCurrency(
            resultado.jurosCompensatorios
          )}
        </div>

        <div>
          Multa:
          {" "}
          {formatCurrency(
            resultado.multa
          )}
        </div>

        <div>
          Honorários:
          {" "}
          {formatCurrency(
            resultado.honorarios
          )}
        </div>

        <div>
          Multa Art. 523:
          {" "}
          {formatCurrency(
            resultado.multa523
          )}
        </div>

        <div>
          Honorários Art. 523:
          {" "}
          {formatCurrency(
            resultado.honorarios523
          )}
        </div>

        <div>
          Custas:
          {" "}
          {formatCurrency(
            resultado.custas
          )}
        </div>

        <div>
          Despesas:
          {" "}
          {formatCurrency(
            resultado.despesas
          )}
        </div>

        <div>
          Pagamentos Atualizados:
          {" "}
          {formatCurrency(
            resultado.pagamentosAtualizados
          )}
        </div>

      </div>

      <hr className="my-4" />

      <div
        className="
          text-2xl
          font-bold
          text-green-700
        "
      >
        TOTAL FINAL:
        {" "}
        {formatCurrency(
          resultado.totalFinal
        )}
      </div>

    </section>
  );
}
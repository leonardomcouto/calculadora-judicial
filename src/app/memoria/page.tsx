"use client";

import {
  useCalculoForm
} from "@/hooks/use-calculo-form";

import {
  formatCurrency
} from "@/utils/currency";

export default function MemoriaPage() {
  const { calculo } =
    useCalculoForm();

  return (
    <main
      className="
        max-w-7xl
        mx-auto
        p-6
        space-y-6
      "
    >
      <h1
        className="
          text-3xl
          font-bold
        "
      >
        Memória de Cálculo
      </h1>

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
          Resumo Geral
        </h2>

        <div className="space-y-2">

          <div>
            Principal:
            {" "}
            {formatCurrency(
              calculo.resultado
                .principal
            )}
          </div>

          <div>
            Correção:
            {" "}
            {formatCurrency(
              calculo.resultado
                .correcaoMonetaria
            )}
          </div>

          <div>
            Juros:
            {" "}
            {formatCurrency(
              calculo.resultado
                .jurosMoratorios
            )}
          </div>

          <div
            className="
              font-bold
            "
          >
            Total Final:
            {" "}
            {formatCurrency(
              calculo.resultado
                .totalFinal
            )}
          </div>

        </div>

      </section>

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
          Parcelas Calculadas
        </h2>

        {calculo
          .parcelasCalculadas
          .length === 0 && (
          <div>
            Nenhuma parcela calculada.
          </div>
        )}

        {calculo
          .parcelasCalculadas
          .map(
            parcela => (
              <div
                key={
                  parcela.ordem
                }
                className="
                  border-b
                  py-3
                "
              >
                <div>
                  Ordem:
                  {" "}
                  {
                    parcela.ordem
                  }
                </div>

                <div>
                  Descrição:
                  {" "}
                  {
                    parcela.descricao
                  }
                </div>

                <div>
                  Valor Original:
                  {" "}
                  {
                    parcela.valorOriginal
                  }
                </div>

                <div>
                  Valor Corrigido:
                  {" "}
                  {
                    parcela.valorCorrigido
                  }
                </div>

                <div>
                  Total:
                  {" "}
                  {
                    parcela.totalParcela
                  }
                </div>
              </div>
            )
          )}

      </section>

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
          Índices Utilizados
        </h2>

        {calculo
          .indicesHistoricos
          .map(
            (
              indice,
              idx
            ) => (
              <div
                key={idx}
              >
                {
                  indice.competencia
                }
                {" - "}
                {
                  indice.indice
                }
                {" = "}
                {
                  indice.valor
                }
                %
              </div>
            )
          )}

      </section>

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
          Memória Completa
        </h2>

        {calculo
          .memoriaCalculo
          .blocos
          .map(
            (
              bloco,
              idx
            ) => (
              <div
                key={idx}
                className="
                  mb-6
                "
              >
                <h3
                  className="
                    font-bold
                  "
                >
                  {
                    bloco.titulo
                  }
                </h3>

                {bloco.linhas.map(
                  (
                    linha,
                    linhaIdx
                  ) => (
                    <div
                      key={
                        linhaIdx
                      }
                    >
                      {linha}
                    </div>
                  )
                )}

              </div>
            )
          )}

      </section>

    </main>
  );
}
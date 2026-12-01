"use client";

export function ResultadoForm() {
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
        Resultado
      </h2>

      <div
        className="
          space-y-2
        "
      >
        <div>
          Principal:
          R$ 0,00
        </div>

        <div>
          Correção:
          R$ 0,00
        </div>

        <div>
          Juros:
          R$ 0,00
        </div>

        <div
          className="
            font-bold
          "
        >
          Total:
          R$ 0,00
        </div>
      </div>

    </section>
  );
}
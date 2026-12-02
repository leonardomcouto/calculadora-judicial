import Link from "next/link";

export default function HomePage() {
  return (
    <main
      className="
        min-h-screen
        flex
        items-center
        justify-center
        bg-gray-100
      "
    >
      <div
        className="
          bg-white
          p-8
          rounded-lg
          shadow-md
          w-full
          max-w-lg
        "
      >
        <h1
          className="
            text-2xl
            font-bold
            text-center
            mb-6
          "
        >
          Calculadora Judicial
        </h1>

        <div className="space-y-3">

          <Link
            href="/novo-calculo"
            className="
              block
              p-3
              rounded
              bg-blue-600
              text-white
              text-center
            "
          >
            Novo Cálculo
          </Link>

          <Link
            href="/memoria"
            className="
              block
              p-3
              rounded
              bg-green-600
              text-white
              text-center
            "
          >
            Memória de Cálculo
          </Link>

          <Link
            href="/indices"
            className="
              block
              p-3
              rounded
              bg-gray-700
              text-white
              text-center
            "
          >
            Índices Econômicos
          </Link>

          <Link
            href="/sobre"
            className="
              block
              p-3
              rounded
              bg-purple-700
              text-white
              text-center
            "
          >
            Sobre
          </Link>

        </div>

      </div>
    </main>
  );
}
import Link from "next/link";

export default function HomePage() {
  return (
    <main
      className="
        min-h-screen
        flex
        items-center
        justify-center
      "
    >
      <div
        className="
          bg-white
          p-8
          rounded-lg
          shadow-md
          max-w-md
          w-full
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
              w-full
              text-center
              bg-blue-600
              text-white
              p-3
              rounded
            "
          >
            Novo Cálculo
          </Link>

        </div>

      </div>
    </main>
  );
}
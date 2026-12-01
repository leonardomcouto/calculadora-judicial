import {
  IdentificacaoForm
} from "@/components/forms/IdentificacaoForm";

import {
  DebitosForm
} from "@/components/forms/DebitosForm";

import {
  CriteriosForm
} from "@/components/forms/CriteriosForm";

import {
  ResultadoForm
} from "@/components/forms/ResultadoForm";

import {
  CalcularButton
} from "@/components/actions/CalcularButton";

export default function NovoCalculoPage() {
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
        Novo Cálculo
      </h1>

      <IdentificacaoForm />

      <DebitosForm />

      <CriteriosForm />

      <CalcularButton />

      <ResultadoForm />

import {
  SalvarButton
} from "@/components/actions/SalvarButton";

import {
  CodigoRecuperacao
} from "@/components/results/CodigoRecuperacao";

    </main>
  );
}
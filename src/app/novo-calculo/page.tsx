import {
  IdentificacaoForm
} from "@/components/forms/IdentificacaoForm";

import {
  DebitosForm
} from "@/components/forms/DebitosForm";

import {
  PagamentosForm
} from "@/components/forms/PagamentosForm";

import {
  CustasDespesasForm
} from "@/components/forms/CustasDespesasForm";

import {
  CriteriosForm
} from "@/components/forms/CriteriosForm";

import {
  ResultadoForm
} from "@/components/forms/ResultadoForm";

import {
  CalcularButton
} from "@/components/actions/CalcularButton";

import {
  SalvarButton
} from "@/components/actions/SalvarButton";

import {
  CodigoRecuperacao
} from "@/components/results/CodigoRecuperacao";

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

      <PagamentosForm />

      <CustasDespesasForm />

      <CriteriosForm />

      <div
        className="
          flex
          gap-4
          flex-wrap
        "
      >
        <CalcularButton />

        <SalvarButton />
      </div>

      <CodigoRecuperacao />

      <ResultadoForm />

    </main>
  );
}
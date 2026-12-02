import {
  useCalculoContext
} from "@/contexts/calculo.context";

export function useCalculoForm() {
  const context =
    useCalculoContext();

  return {
    calculo:
      context.calculo,

    setCalculo:
      context.setCalculo,

    atualizarIdentificacao:
      context.atualizarIdentificacao,

    atualizarCriterio:
      context.atualizarCriterio,

    adicionarDebito:
      context.adicionarDebito,

    atualizarDebito:
      context.atualizarDebito,

    removerDebito:
      context.removerDebito,

    adicionarPagamento:
      context.adicionarPagamento,

    atualizarPagamento:
      context.atualizarPagamento,

    removerPagamento:
      context.removerPagamento,

    adicionarCustaDespesa:
      context.adicionarCustaDespesa,

    atualizarCustaDespesa:
      context.atualizarCustaDespesa,

    removerCustaDespesa:
      context.removerCustaDespesa
  };
}
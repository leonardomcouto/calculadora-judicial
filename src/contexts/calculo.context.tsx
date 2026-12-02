"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode
} from "react";

import {
  Calculo,
  Debito,
  Pagamento,
  CustaDespesa
} from "@/types/calculo.types";

import {
  ENGINE_VERSION,
  SCHEMA_VERSION
} from "@/constants/schema-version";

function generateId() {
  return crypto.randomUUID();
}

const calculoInicial: Calculo = {
  schemaVersion: SCHEMA_VERSION,

  engineVersion: ENGINE_VERSION,

  codigo: "",

  identificacao: {
    numeroProcesso: "",
    autor: "",
    reu: "",
    descricao: "",
    observacoes: "",
    dataElaboracao: new Date()
      .toISOString()
      .slice(0, 10),
    dataBase: ""
  },

  criterios: {
    indiceCorrecao: "IPCA-E",

    jurosMoratorios: {
      tipo: "simples",
      taxa: "1",
      proRataDie: false
    },

    jurosCompensatorios: {
      tipo: "simples",
      taxa: "0",
      proRataDie: false
    },

    multa: {
      percentual: "0",
      valorFixo: "0"
    },

    honorarios: {
      percentual: "0",
      valorFixo: "0",
      incidirSobreMulta: false
    },

    artigo523: {
      modo: "nao_aplicar"
    },

    atualizarPagamentos: true
  },

  parametrosEfetivos: {
    indiceCorrecao: "",
    competenciasUtilizadas: [],
    baseMulta: "0",
    baseHonorarios: "0",
    baseArt523: "0"
  },

  debitos: [],

  pagamentos: [],

  custasDespesas: [],

  parcelasCalculadas: [],

  indicesHistoricos: [],

  memoriaCalculo: {
    blocos: []
  },

  resultado: {
    principal: "0",
    correcaoMonetaria: "0",
    jurosMoratorios: "0",
    jurosCompensatorios: "0",
    baseMulta: "0",
    multa: "0",
    baseHonorarios: "0",
    honorarios: "0",
    baseArt523: "0",
    multa523: "0",
    honorarios523: "0",
    custas: "0",
    despesas: "0",
    pagamentosOriginal: "0",
    pagamentosAtualizados: "0",
    subtotalAntesAbatimentos: "0",
    totalAbatimentos: "0",
    totalFinal: "0"
  },

  historicoVersoes: [],

  hash: ""
};

interface CalculoContextType {
  calculo: Calculo;

  setCalculo: (
    calculo: Calculo
  ) => void;

  atualizarIdentificacao: (
    campo: keyof Calculo["identificacao"],
    valor: string
  ) => void;

  atualizarCriterio: (
    campo: keyof Calculo["criterios"],
    valor: unknown
  ) => void;

  adicionarDebito: () => void;

  atualizarDebito: (
    id: string,
    campo: keyof Debito,
    valor: string
  ) => void;

  removerDebito: (
    id: string
  ) => void;

  adicionarPagamento: () => void;

  atualizarPagamento: (
    id: string,
    campo: keyof Pagamento,
    valor: string
  ) => void;

  removerPagamento: (
    id: string
  ) => void;

  adicionarCustaDespesa: (
    tipo: "custa" | "despesa"
  ) => void;

  atualizarCustaDespesa: (
    id: string,
    campo: keyof CustaDespesa,
    valor: unknown
  ) => void;

  removerCustaDespesa: (
    id: string
  ) => void;
}

const CalculoContext =
  createContext<
    CalculoContextType | undefined
  >(undefined);

export function CalculoProvider({
  children
}: {
  children: ReactNode;
}) {
  const [
    calculo,
    setCalculo
  ] = useState(calculoInicial);

  function atualizarIdentificacao(
    campo: keyof Calculo["identificacao"],
    valor: string
  ) {
    setCalculo(prev => ({
      ...prev,

      identificacao: {
        ...prev.identificacao,

        [campo]: valor
      }
    }));
  }

  function atualizarCriterio(
    campo: keyof Calculo["criterios"],
    valor: unknown
  ) {
    setCalculo(prev => ({
      ...prev,

      criterios: {
        ...prev.criterios,

        [campo]: valor
      }
    }));
  }

  function adicionarDebito() {
    const novoDebito: Debito = {
  id: generateId(),

  vencimento: "",

  descricao: "",

  valorOriginal: ""
};

    setCalculo(prev => ({
      ...prev,

      debitos: [
        ...prev.debitos,
        novoDebito
      ]
    }));
  }

  function atualizarDebito(
  id: string,
  campo: keyof Debito,
  valor: string
) {
  console.log(
    "Atualizando débito:",
    id,
    campo,
    valor
  );

  setCalculo(prev => ({
    ...prev,

    debitos: prev.debitos.map(
      debito => {
        if (
          debito.id !== id
        ) {
          return debito;
        }

        return {
          ...debito,

          [campo]: valor
        };
      }
    )
  }));
}


  function removerDebito(
    id: string
  ) {
    setCalculo(prev => ({
      ...prev,

      debitos:
        prev.debitos.filter(
          item =>
            item.id !== id
        )
    }));
  }

  function adicionarPagamento() {
    const pagamento: Pagamento = {
      id: generateId(),

      tipo: "pagamento",

      data: "",

      descricao: "",

      valorOriginal: ""
    };

    setCalculo(prev => ({
      ...prev,

      pagamentos: [
        ...prev.pagamentos,
        pagamento
      ]
    }));
  }

  function atualizarPagamento(
  id: string,
  campo: keyof Pagamento,
  valor: string
) {
  setCalculo(prev => ({
    ...prev,

    pagamentos:
      prev.pagamentos.map(
        item =>
          item.id === id
            ? {
                ...item,

                [campo]: valor
              }
            : item
      )
  }));
}

  function removerPagamento(
    id: string
  ) {
    setCalculo(prev => ({
      ...prev,

      pagamentos:
        prev.pagamentos.filter(
          item =>
            item.id !== id
        )
    }));
  }

  function adicionarCustaDespesa(
    tipo:
      | "custa"
      | "despesa"
  ) {
    const item: CustaDespesa = {
      id: generateId(),

      tipo,

      data: "",

      descricao: "",

      valorOriginal: "",

      aplicarJuros: false
    };

    setCalculo(prev => ({
      ...prev,

      custasDespesas: [
        ...prev.custasDespesas,
        item
      ]
    }));
  }

 function atualizarCustaDespesa(
  id: string,
  campo: keyof CustaDespesa,
  valor: unknown
) {
  setCalculo(prev => ({
    ...prev,

    custasDespesas:
      prev.custasDespesas.map(
        item =>
          item.id === id
            ? {
                ...item,

                [campo]: valor
              }
            : item
      )
  }));
}

  function removerCustaDespesa(
    id: string
  ) {
    setCalculo(prev => ({
      ...prev,

      custasDespesas:
        prev.custasDespesas.filter(
          item =>
            item.id !== id
        )
    }));
  }

  return (
    <CalculoContext.Provider
      value={{
        calculo,

        setCalculo,

        atualizarIdentificacao,

        atualizarCriterio,

        adicionarDebito,

        atualizarDebito,

        removerDebito,

        adicionarPagamento,

        atualizarPagamento,

        removerPagamento,

        adicionarCustaDespesa,

        atualizarCustaDespesa,

        removerCustaDespesa
      }}
    >
      {children}
    </CalculoContext.Provider>
  );
}

export function useCalculoContext() {
  const context =
    useContext(
      CalculoContext
    );

  if (!context) {
    throw new Error(
      "useCalculoContext deve ser usado dentro de CalculoProvider"
    );
  }

  return context;
}
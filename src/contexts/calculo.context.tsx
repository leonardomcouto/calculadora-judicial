"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode
} from "react";

import {
  Calculo,
  Debito
} from "@/types/calculo.types";

import {
  ENGINE_VERSION,
  SCHEMA_VERSION
} from "@/constants/schema-version";

function generateId() {
  return `${Date.now()}-${Math.random()}`;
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

  adicionarDebito: () => void;

  atualizarDebito: (
    id: string,
    campo: keyof Debito,
    valor: string
  ) => void;

  removerDebito: (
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
  ] = useState<Calculo>(
    calculoInicial
  );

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
    setCalculo(prev => ({
      ...prev,

      debitos: prev.debitos.map(
        debito =>
          debito.id === id
            ? {
                ...debito,

                [campo]: valor
              }
            : debito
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
          debito =>
            debito.id !== id
        )
    }));
  }

  return (
    <CalculoContext.Provider      calculo,

        setCalculo,

        atualizarIdentificacao,

        adicionarDebito,

        atualizarDebito,

        removerDebito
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
      "Context não encontrado"
    );
  }

  return context;
}
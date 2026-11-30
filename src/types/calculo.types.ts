import {
  CalculationCode,
  ISODate,
  MonetaryValue
} from "./common.types";

import {
  JurosConfig
} from "./juros.types";

import {
  CompetenciaIndice
} from "./indice.types";

import {
  ResultadoConsolidado
} from "./resultado.types";

import {
  MemoryReport
} from "./memory.types";

export interface Identificacao {
  numeroProcesso: string;

  autor: string;

  reu: string;

  descricao: string;

  observacoes: string;

  dataElaboracao: ISODate;

  dataBase: ISODate;
}

export interface Debito {
  id: string;

  vencimento: ISODate;

  descricao: string;

  valorOriginal: MonetaryValue;
}

export type TipoPagamento =
  | "pagamento"
  | "deposito_judicial"
  | "compensacao"
  | "abatimento";

export interface Pagamento {
  id: string;

  tipo: TipoPagamento;

  data: ISODate;

  descricao: string;

  valorOriginal: MonetaryValue;
}

export interface CustaDespesa {
  id: string;

  tipo:
    | "custa"
    | "despesa";

  data: ISODate;

  descricao: string;

  valorOriginal: MonetaryValue;

  aplicarJuros: boolean;
}

export interface Multa {
  percentual: string;

  valorFixo: string;
}

export interface Honorarios {
  percentual: string;

  valorFixo: string;

  incidirSobreMulta: boolean;
}

export interface Artigo523 {
  modo:
    | "multa_honorarios"
    | "somente_multa"
    | "nao_aplicar";
}

export interface Criterios {
  indiceCorrecao: string;

  jurosMoratorios:
    JurosConfig;

  jurosCompensatorios:
    JurosConfig;

  multa: Multa;

  honorarios: Honorarios;

  artigo523: Artigo523;

  atualizarPagamentos: boolean;
}

export interface ParcelaCalculada {
  ordem: number;

  vencimento: string;

  descricao: string;

  valorOriginal: string;

  fatorCorrecao: string;

  valorCorrigido: string;

  jurosMoratorios: string;

  jurosCompensatorios: string;

  totalParcela: string;
}

export interface ParametrosEfetivos {
  indiceCorrecao: string;

  competenciasUtilizadas:
    CompetenciaIndice[];

  baseMulta: string;

  baseHonorarios: string;

  baseArt523: string;
}

export interface HistoricoVersao {
  versao: number;

  data: string;

  descricao: string;
}

export interface Calculo {
  schemaVersion: string;

  engineVersion: string;

  codigo: CalculationCode;

  identificacao: Identificacao;

  criterios: Criterios;

  parametrosEfetivos:
    ParametrosEfetivos;

  debitos: Debito[];

  pagamentos: Pagamento[];

  custasDespesas:
    CustaDespesa[];

  parcelasCalculadas:
    ParcelaCalculada[];

  indicesHistoricos:
    CompetenciaIndice[];

  memoriaCalculo:
    MemoryReport;

  resultado:
    ResultadoConsolidado;

  historicoVersoes:
    HistoricoVersao[];

  hash: string;
}
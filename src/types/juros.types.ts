export type TipoJuros =
  | "simples"
  | "compostos"
  | "legal406"
  | "legal14905"
  | "personalizado";

export interface JurosConfig {
  tipo: TipoJuros;

  taxa: string;

  termoInicial?: string;

  proRataDie: boolean;
}
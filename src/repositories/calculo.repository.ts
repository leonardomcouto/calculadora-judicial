import {
  Calculo
} from "@/types/calculo.types";

export interface CalculoRepository {
  salvar(
    calculo: Calculo
  ): Promise<void>;

  recuperar(
    codigo: string
  ): Promise<
    Calculo | null
  >;

  recuperarVersao(
    codigo: string,
    versao: number
  ): Promise<
    Calculo | null
  >;

  excluirVersao(
    codigo: string,
    versao: number
  ): Promise<void>;
}
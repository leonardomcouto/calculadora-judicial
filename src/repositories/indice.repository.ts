import {
  CompetenciaIndice
} from "@/types/indice.types";

export interface IndiceRepository {
  buscarIndice(
    indice: string,
    competencia: string
  ): Promise<
    CompetenciaIndice | null
  >;

  buscarPeriodo(
    indice: string,
    competencias: string[]
  ): Promise<
    CompetenciaIndice[]
  >;

  listar(
    indice: string
  ): Promise<
    CompetenciaIndice[]
  >;

  salvar(
    item: CompetenciaIndice
  ): Promise<void>;

  atualizar(
    item: CompetenciaIndice
  ): Promise<void>;

  excluir(
    indice: string,
    competencia: string
  ): Promise<void>;
}
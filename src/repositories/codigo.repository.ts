export interface CodigoRepository {
  existe(
    codigo: string
  ): Promise<boolean>;
}
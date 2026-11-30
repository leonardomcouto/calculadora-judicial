export interface VersionInfo {
  versao: number;

  arquivo: string;
}

export interface RetentionResult {
  manter: VersionInfo[];

  remover: VersionInfo[];
}

export class VersionService {
  static nextVersion(
    versaoAtual = 0
  ): number {
    return (
      versaoAtual + 1
    );
  }

  static getFileName(
    versao: number
  ) {
    return `v${versao}.json`;
  }

  static applyRetention(
    versoes: VersionInfo[]
  ): RetentionResult {
    const ordenadas = [
      ...versoes
    ].sort(
      (a, b) =>
        b.versao -
        a.versao
    );

    return {
      manter:
        ordenadas.slice(
          0,
          3
        ),

      remover:
        ordenadas.slice(
          3
        )
    };
  }
}
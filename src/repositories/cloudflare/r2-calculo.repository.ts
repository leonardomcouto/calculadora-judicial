async salvar(
  calculo: Calculo
) {
  const versaoAtual =
    calculo.historicoVersoes.at(-1)
      ?.versao ?? 1;

  await this.bucket.put(
    `${calculo.codigo}/v${versaoAtual}.json`,
    JSON.stringify(
      calculo,
      null,
      2
    )
  );

  await this.bucket.put(
    `${calculo.codigo}/atual.json`,
    JSON.stringify(
      {
        codigo:
          calculo.codigo,

        versaoAtual,

        arquivo:
          `v${versaoAtual}.json`
      }
    )
  );
}
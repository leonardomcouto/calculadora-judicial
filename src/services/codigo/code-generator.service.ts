export class CodeGeneratorService {
  static generate(): string {
    const letras =
      "ABCDEFGHJKLMNPQRSTUVWXYZ";

    const numeros =
      "23456789";

    function random(
      chars: string,
      length: number
    ) {
      return Array.from({
        length
      })
        .map(
          () =>
            chars[
              Math.floor(
                Math.random() *
                  chars.length
              )
            ]
        )
        .join("");
    }

    return (
      `${random(
        letras,
        4
      )}-${random(
        numeros,
        4
      )}`
    );
  }
}
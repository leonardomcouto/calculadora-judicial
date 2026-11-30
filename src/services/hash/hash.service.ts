export class HashService {
  static async generate(
    payload: unknown
  ): Promise<string> {
    const json =
      JSON.stringify(
        payload
      );

    const encoder =
      new TextEncoder();

    const data =
      encoder.encode(
        json
      );

    const hashBuffer =
      await crypto.subtle.digest(
        "SHA-256",
        data
      );

    return Array.from(
      new Uint8Array(
        hashBuffer
      )
    )
      .map(byte =>
        byte
          .toString(16)
          .padStart(
            2,
            "0"
          )
      )
      .join("");
  }

  static async verify(
    payload: unknown,
    hash: string
  ): Promise<boolean> {
    const generated =
      await this.generate(
        payload
      );

    return (
      generated === hash
    );
  }
}
export interface D1Database {
  prepare(
    query: string
  ): {
    bind(
      ...values: unknown[]
    ): {
      first<T>(): Promise<T | null>;

      all<T>(): Promise<{
        results: T[];
      }>;

      run(): Promise<unknown>;
    };
  };
}
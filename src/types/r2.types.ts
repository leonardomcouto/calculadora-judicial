export interface R2Bucket {
  put(
    key: string,
    value: string
  ): Promise<void>;

  get(
    key: string
  ): Promise<{
    text(): Promise<string>;
  } | null>;

  delete(
    key: string
  ): Promise<void>;
}
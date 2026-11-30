import { z } from "zod";

export const CodigoSchema =
  z.object({
    codigo:
      z.string()
        .min(9)
        .max(9)
  });

export const HealthSchema =
  z.object({
    status:
      z.string(),

    timestamp:
      z.string()
  });  
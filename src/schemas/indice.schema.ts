import { z } from "zod";

export const CompetenciaIndiceSchema =
  z.object({
    competencia:
      z.string(),

    indice:
      z.string(),

    valor:
      z.number(),

    fonte:
      z.string()
  });   
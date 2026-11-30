import { z } from "zod";

export const DebitoSchema =
  z.object({
    id: z.string(),

    vencimento:
      z.string(),

    descricao:
      z.string(),

    valorOriginal:
      z.string()
  });

export const PagamentoSchema =
  z.object({
    id: z.string(),

    tipo: z.enum([
      "pagamento",
      "deposito_judicial",
      "compensacao",
      "abatimento"
    ]),

    data: z.string(),

    descricao:
      z.string(),

    valorOriginal:
      z.string()
  });

export const CustaDespesaSchema =
  z.object({
    id: z.string(),

    tipo: z.enum([
      "custa",
      "despesa"
    ]),

    data: z.string(),

    descricao:
      z.string(),

    valorOriginal:
      z.string(),

    aplicarJuros:
      z.boolean()
  });

export const CalculoSchema =
  z.object({
    schemaVersion:
      z.string(),

    engineVersion:
      z.string(),

    codigo:
      z.string(),

    debitos:
      z.array(
        DebitoSchema
      ),

    pagamentos:
      z.array(
        PagamentoSchema
      ),

    custasDespesas:
      z.array(
        CustaDespesaSchema
      ),

    hash:
      z.string()
  });
"use client";

import { Button } from "@/components/ui/Button";

import {
  useCalculoForm
} from "@/hooks/use-calculo-form";

import {
  CodeGeneratorService
} from "@/services/codigo/code-generator.service";

import {
  HashService
} from "@/services/hash/hash.service";

import {
  CalculoApiService
} from "@/services/api/calculo-api.service";

export function SalvarButton() {
  const {
    calculo,
    setCalculo
  } = useCalculoForm();

  async function handleSalvar() {
    try {
      let calculoAtual =
        calculo;

      /**
       * Gera código se ainda não existir.
       */

      if (
        !calculoAtual.codigo
      ) {
        calculoAtual = {
          ...calculoAtual,

          codigo:
            CodeGeneratorService.generate()
        };
      }

      /**
       * Gera hash atualizado.
       */

      const hash =
        await HashService.generate(
          calculoAtual
        );

      calculoAtual = {
        ...calculoAtual,

        hash
      };

      /**
       * Atualiza o Context.
       */

      setCalculo(
        calculoAtual
      );

      /**
       * Persistência.
       */

      const resultado =
        await CalculoApiService.salvar(
          calculoAtual
        );

      if (
        resultado?.success ===
        false
      ) {
        throw new Error(
          resultado.error
        );
      }

      alert(
        [
          "Cálculo salvo com sucesso.",
          "",
          `Código: ${calculoAtual.codigo}`
        ].join("\n")
      );
    } catch (
      error
    ) {
      console.error(
        error
      );

      alert(
        "Erro ao salvar cálculo."
      );
    }
  }

  return (
    <Button
      variant="success"
      onClick={
        handleSalvar
      }
    >
      Salvar
    </Button>
  );
}
"use client";

import { useState } from "react";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

import {
  useCalculoForm
} from "@/hooks/use-calculo-form";

import {
  CalculoApiService
} from "@/services/api/calculo-api.service";

export function RecuperarButton() {
  const [codigo, setCodigo] =
    useState("");

  const {
    setCalculo
  } = useCalculoForm();

  async function recuperar() {
    try {
      const calculo =
        await CalculoApiService.recuperar(
          codigo
        );

      setCalculo(
        calculo
      );

      alert(
        "Cálculo recuperado com sucesso."
      );
    } catch (
      error
    ) {
      console.error(
        error
      );

      alert(
        "Código não encontrado."
      );
    }
  }

  return (
    <div
      className="
        flex
        gap-2
      "
    >
      <Input
        value={codigo}
        placeholder="ALZJ-3267"
        onChange={e =>
          setCodigo(
            e.target.value
          )
        }
      />

      <Button
        onClick={
          recuperar
        }
      >
        Buscar
      </Button>
    </div>
  );
}
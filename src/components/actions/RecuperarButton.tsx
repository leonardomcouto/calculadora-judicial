"use client";

import { useState } from "react";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

import {
  useCalculoForm
} from "@/hooks/use-calculo-form";

export function RecuperarButton() {
  const [
    codigo,
    setCodigo
  ] = useState("");

  const {
    setCalculo
  } = useCalculoForm();

  function recuperar() {
    const json =
      const calculo =
  await CalculoApiService.recuperar(
    codigo
  );

setCalculo(
  calculo
);

    if (!json) {
      alert(
        "Código não encontrado."
      );
      return;
    }

    setCalculo(
      JSON.parse(json)
    );
  }

  return (
    <div className="flex gap-2">

      <Input
        value={codigo}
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
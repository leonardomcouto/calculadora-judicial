"use client";

import {
  createContext,
  useContext
} from "react";

import {
  Calculo
} from "@/types/calculo.types";

interface CalculoContextType {
  calculo: Calculo | null;

  setCalculo: (
    calculo: Calculo
  ) => void;
}

export const CalculoContext =
  createContext<
    CalculoContextType | undefined
  >(undefined);

export function useCalculoContext() {
  const context =
    useContext(
      CalculoContext
    );

  if (!context) {
    throw new Error(
      "Context não encontrado"
    );
  }

  return context;
}
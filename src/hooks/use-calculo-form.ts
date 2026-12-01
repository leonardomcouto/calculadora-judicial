import {
  useCalculoContext
} from "@/contexts/calculo.context";

export function useCalculoForm() {
  return useCalculoContext();
}
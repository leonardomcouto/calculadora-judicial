"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function DebitosForm() {
  return (
    <section
      className="
        border
        rounded
        bg-white
        p-4
      "
    >
      <div
        className="
          flex
          justify-between
          items-center
          mb-4
        "
      >
        <h2
          className="
            text-xl
            font-bold
          "
        >
          Débitos
        </h2>

        <Button>
          Adicionar Débito
        </Button>
      </div>

      <table
        className="
          w-full
          border
        "
      >
        <thead>
          <tr>
            <th>Vencimento</th>
            <th>Descrição</th>
            <th>Valor</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>
              <Input
                type="date"
              />
            </td>

            <td>
              <Input />
            </td>

            <td>
              <Input />
            </td>
          </tr>
        </tbody>

      </table>
    </section>
  );
}
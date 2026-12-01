import "./globals.css";

import type {
  Metadata
} from "next";

import {
  APP_NAME
} from "@/constants/app";

import {
  CalculoProvider
} from "@/contexts/calculo.context";

export const metadata: Metadata = {
  title: APP_NAME,

  description:
    "Sistema de cálculos judiciais"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <CalculoProvider>
          {children}
        </CalculoProvider>
      </body>
    </html>
  );
}
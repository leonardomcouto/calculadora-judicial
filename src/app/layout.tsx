import "./globals.css";

import type {
  Metadata
} from "next";

import {
  APP_NAME
} from "@/constants/app";

export const metadata: Metadata = {
  title: APP_NAME,

  description:
    "Sistema de cálculos judiciais"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
      </body>
    </html>
  );
}
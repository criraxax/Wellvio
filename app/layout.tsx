import type React from "react"
import type { Metadata } from "next"
import ClientRootLayout from "./clientLayout"

export const metadata: Metadata = {
  title: "Wellvio - Planos de Emagrecimento Personalizados por IA",
  description:
    "Transforme sua vida com planos de emagrecimento personalizados criados por inteligência artificial. Alimentação e exercícios adaptados ao seu perfil.",
  keywords: "emagrecimento, dieta, exercícios, IA, plano personalizado, saúde, fitness",
  generator: "v0.dev",
  manifest: "/manifest.json",
  other: {
    "mobile-web-app-capable": "yes",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "default",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <ClientRootLayout>{children}</ClientRootLayout>
}


import './globals.css'

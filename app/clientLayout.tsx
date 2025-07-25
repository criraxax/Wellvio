"use client"

import type React from "react"
import { Inter, Poppins } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { ThemeSelectionModal } from "@/components/theme-selection-modal"
import { useState, useEffect } from "react"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
})

export default function ClientRootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [showThemeModal, setShowThemeModal] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Verifica se o usuário já selecionou um tema explicitamente antes
    const themeSelected = localStorage.getItem("themeSelectedByUser")
    if (!themeSelected) {
      setShowThemeModal(true)
    }
  }, [])

  const handleCloseThemeModal = () => {
    setShowThemeModal(false)
    // Garante que a flag seja definida quando o modal é fechado, mesmo que o usuário apenas o feche sem selecionar
    localStorage.setItem("themeSelectedByUser", "true")
  }

  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/icon-192x192.png" />
        <meta name="theme-color" content="#10b981" />
      </head>
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
          {mounted && showThemeModal && <ThemeSelectionModal isOpen={showThemeModal} onClose={handleCloseThemeModal} />}
        </ThemeProvider>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Service Worker para notificações
              if ('serviceWorker' in navigator) {
                navigator.serviceWorker.register('/sw.js').catch(console.error);
              }
              
              // Verificar suporte a notificações
              if ('Notification' in window) {
                console.log('Notificações suportadas');
              }
            `,
          }}
        />
      </body>
    </html>
  )
}

"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, Sparkles, Target, Users, ArrowRight, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [isDarkMode, setIsDarkMode] = useState(false)

  useEffect(() => {
    // Verificar modo escuro
    const darkMode = localStorage.getItem("darkMode") === "true"
    setIsDarkMode(darkMode)

    if (darkMode) {
      document.documentElement.classList.add("dark")
    }

    // Verificar se o usuário já está cadastrado
    const userData = localStorage.getItem("userData")
    if (userData) {
      // Se já tem dados, redirecionar para o dashboard
      router.push("/dashboard")
    } else {
      setIsLoading(false)
    }
  }, [router])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-400 via-blue-500 to-purple-600 dark:from-emerald-600 dark:via-blue-700 dark:to-purple-800 flex items-center justify-center">
        <div className="text-white text-xl">Carregando...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-400 via-blue-500 to-purple-600 dark:from-emerald-600 dark:via-blue-700 dark:to-purple-800 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-black/20 dark:bg-black/40" />
      <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 dark:bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 dark:bg-white/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="px-6 py-8">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-white/20 dark:bg-white/10 backdrop-blur-lg rounded-xl flex items-center justify-center border border-white/30 dark:border-white/20">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white">Wellvio</span>
          </div>
        </header>

        {/* Hero Section */}
        <div className="flex-1 flex flex-col justify-center px-6 text-center text-white">
          <div className="max-w-md mx-auto space-y-8">
            <div className="space-y-4">
              <div className="w-20 h-20 bg-white/20 dark:bg-white/10 backdrop-blur-lg rounded-3xl flex items-center justify-center mx-auto border border-white/30 dark:border-white/20">
                <Sparkles className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-4xl font-bold leading-tight">
                Transforme sua vida com{" "}
                <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">IA</span>
              </h1>
              <p className="text-xl text-white/80 leading-relaxed">
                Planos personalizados de saúde, fitness e bem-estar criados especialmente para você
              </p>
            </div>

            {/* Features */}
            <div className="space-y-4">
              <Card className="bg-white/10 dark:bg-white/5 backdrop-blur-lg border-white/20 dark:border-white/10">
                <CardContent className="p-4 flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-500/20 rounded-xl flex items-center justify-center">
                    <Target className="w-5 h-5 text-green-300" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-white">Planos Personalizados</h3>
                    <p className="text-sm text-white/70">Baseados no seu perfil e objetivos</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/10 dark:bg-white/5 backdrop-blur-lg border-white/20 dark:border-white/10">
                <CardContent className="p-4 flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-blue-300" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-white">Inteligência Artificial</h3>
                    <p className="text-sm text-white/70">Tecnologia avançada para resultados reais</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/10 dark:bg-white/5 backdrop-blur-lg border-white/20 dark:border-white/10">
                <CardContent className="p-4 flex items-center space-x-3">
                  <div className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center">
                    <Users className="w-5 h-5 text-purple-300" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-white">Acompanhamento Completo</h3>
                    <p className="text-sm text-white/70">Monitore seu progresso em tempo real</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* CTA */}
            <div className="space-y-4">
              <Link href="/onboarding">
                <Button
                  size="lg"
                  className="w-full bg-white text-gray-900 hover:bg-white/90 font-semibold py-4 text-lg rounded-2xl shadow-xl"
                >
                  Começar Agora
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>

              <div className="flex items-center justify-center space-x-2 text-white/60 text-sm">
                <CheckCircle className="w-4 h-4" />
                <span>Gratuito para começar</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="px-6 py-8 text-center text-white/60 text-sm">
          <p>© 2024 Wellvio. Transformando vidas através da tecnologia.</p>
        </footer>
      </div>
    </div>
  )
}

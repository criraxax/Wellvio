"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, Brain, ArrowRight, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function OnboardingPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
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
      <div className="min-h-screen bg-gradient-to-br from-emerald-400 via-blue-500 to-purple-600 flex items-center justify-center">
        <div className="text-white text-xl">Carregando...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-400 via-blue-500 to-purple-600 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-black/20" />
      <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="px-6 py-8">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-lg rounded-xl flex items-center justify-center border border-white/30">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white">Wellvio</span>
          </Link>
        </header>

        {/* Content */}
        <div className="flex-1 flex flex-col justify-center px-6 text-center text-white">
          <div className="max-w-md mx-auto space-y-8">
            <div className="space-y-4">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-lg rounded-3xl flex items-center justify-center mx-auto border border-white/30">
                <Brain className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-3xl font-bold leading-tight">Como funciona?</h1>
              <p className="text-lg text-white/80">
                Nossa IA analisa seu perfil e cria planos personalizados para transformar sua vida
              </p>
            </div>

            {/* Steps */}
            <div className="space-y-4">
              <Card className="bg-white/10 backdrop-blur-lg border-white/20">
                <CardContent className="p-6 text-left">
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      1
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-2">Conte sobre você</h3>
                      <p className="text-white/70 text-sm">
                        Compartilhe suas informações básicas, objetivos e preferências
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-lg border-white/20">
                <CardContent className="p-6 text-left">
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      2
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-2">IA cria seu plano</h3>
                      <p className="text-white/70 text-sm">
                        Nossa inteligência artificial analisa tudo e gera um plano único para você
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-lg border-white/20">
                <CardContent className="p-6 text-left">
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      3
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-2">Acompanhe resultados</h3>
                      <p className="text-white/70 text-sm">Monitore seu progresso e veja sua transformação acontecer</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Benefits */}
            <div className="bg-white/10 backdrop-blur-lg border-white/20 rounded-2xl p-6">
              <h3 className="font-semibold text-white mb-4">O que você vai receber:</h3>
              <div className="space-y-3 text-left">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-300" />
                  <span className="text-white/80 text-sm">Plano de alimentação personalizado</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-300" />
                  <span className="text-white/80 text-sm">Rotina de exercícios adaptada</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-300" />
                  <span className="text-white/80 text-sm">Dicas de bem-estar e saúde mental</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-300" />
                  <span className="text-white/80 text-sm">Acompanhamento de progresso</span>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="space-y-4">
              <Link href="/cadastro">
                <Button
                  size="lg"
                  className="w-full bg-white text-gray-900 hover:bg-white/90 font-semibold py-4 text-lg rounded-2xl shadow-xl"
                >
                  Vamos começar!
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>

              <p className="text-white/60 text-sm">Leva apenas 2 minutos para começar sua transformação</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

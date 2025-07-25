"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Heart, ArrowRight } from "lucide-react"

export default function ObrigadoPage() {
  const router = useRouter()

  useEffect(() => {
    // Marcar que o pagamento foi aprovado via checkout externo
    localStorage.setItem("hasPaid", "true")
    localStorage.setItem("paymentMethod", "external_checkout")

    // Opcional: salvar timestamp do pagamento
    localStorage.setItem("paymentDate", new Date().toISOString())
  }, [])

  const handleContinue = () => {
    // Verificar se o usuário tem dados cadastrados
    const userData = localStorage.getItem("userData")

    if (userData) {
      // Se já tem dados, ir para o dashboard
      router.push("/dashboard")
    } else {
      // Se não tem dados, ir para o onboarding
      router.push("/onboarding")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-400 via-blue-500 to-purple-600 dark:from-emerald-600 dark:via-blue-700 dark:to-purple-800 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-black/20 dark:bg-black/40" />
      <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 dark:bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 dark:bg-white/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="relative z-10 min-h-screen flex flex-col justify-center px-6">
        <div className="max-w-md mx-auto text-center space-y-8">
          {/* Header */}
          <div className="flex items-center justify-center space-x-2 mb-8">
            <div className="w-10 h-10 bg-white/20 dark:bg-white/10 backdrop-blur-lg rounded-xl flex items-center justify-center border border-white/30 dark:border-white/20">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white">Wellvio</span>
          </div>

          {/* Success Card */}
          <Card className="bg-white/10 dark:bg-white/5 backdrop-blur-lg border-white/20 dark:border-white/10">
            <CardContent className="p-8 text-center space-y-6">
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-10 h-10 text-green-300" />
              </div>

              <div className="space-y-3">
                <h1 className="text-3xl font-bold text-white">Pagamento Aprovado! 🎉</h1>
                <p className="text-white/80 text-lg">Obrigado por escolher o Wellvio Premium</p>
              </div>

              <div className="bg-green-500/10 border border-green-500/20 rounded-2xl p-4">
                <p className="text-green-300 font-medium">✅ Seu acesso premium foi ativado com sucesso</p>
              </div>

              <div className="space-y-3 text-white/70 text-sm">
                <p>• Planos personalizados ilimitados</p>
                <p>• Acompanhamento detalhado do progresso</p>
                <p>• Suporte prioritário</p>
                <p>• Acesso vitalício a todas as funcionalidades</p>
              </div>
            </CardContent>
          </Card>

          {/* Continue Button */}
          <Button
            onClick={handleContinue}
            size="lg"
            className="w-full bg-white text-gray-900 hover:bg-white/90 font-semibold py-4 text-lg rounded-2xl shadow-xl"
          >
            Continuar para o App
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>

          <p className="text-white/60 text-sm">Bem-vindo à família Wellvio Premium! 🚀</p>
        </div>
      </div>
    </div>
  )
}

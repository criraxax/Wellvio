"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Target,
  Plus,
  TrendingUp,
  Award,
  Sparkles,
  ChevronRight,
  FlameIcon as Fire,
  Droplets,
  Moon,
  Settings,
} from "lucide-react"
import Link from "next/link"
import { BottomNavigation } from "@/components/bottom-navigation"
import { useRouter } from "next/navigation"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ThemeSelectionModal } from "@/components/theme-selection-modal"
import { PhysicalDataModal } from "@/components/physical-data-modal"

interface UserData {
  nome: string
  email: string
  telefone: string
  idade?: string
  peso?: string
  altura?: string
}

interface PhysicalData {
  idade: string
  peso: string
  altura: string
}

export default function DashboardPage() {
  const router = useRouter()
  const [userData, setUserData] = useState<UserData | null>(null)
  const [plansHistory, setPlansHistory] = useState<any[]>([])
  const [showThemeModal, setShowThemeModal] = useState(false)
  const [showPhysicalDataModal, setShowPhysicalDataModal] = useState(false)
  const [hasPremiumAccess, setHasPremiumAccess] = useState(false)

  useEffect(() => {
    // Verificar se o usuário está cadastrado
    const savedUserData = localStorage.getItem("userData")
    if (!savedUserData) {
      router.push("/cadastro")
      return
    }

    const user = JSON.parse(savedUserData)
    setUserData(user)

    // Verificar se tem acesso premium
    const hasPaid = localStorage.getItem("hasPaid") === "true"
    setHasPremiumAccess(hasPaid)

    // Carregar histórico de planos
    const savedHistory = localStorage.getItem("plansHistory")
    if (savedHistory) {
      setPlansHistory(JSON.parse(savedHistory))
    }

    // Verificar se precisa coletar dados físicos (prioridade máxima)
    const needsPhysicalData = localStorage.getItem("needsPhysicalData") === "true"
    if (needsPhysicalData) {
      setTimeout(() => {
        setShowPhysicalDataModal(true)
      }, 500)
      return
    }

    // Verificar se é a primeira vez que o usuário acessa o dashboard (só depois dos dados físicos)
    const hasSeenThemeModal = localStorage.getItem("hasSeenThemeModal")
    if (!hasSeenThemeModal) {
      setTimeout(() => {
        setShowThemeModal(true)
      }, 1000)
    }
  }, [router])

  const handlePhysicalDataComplete = (physicalData: PhysicalData) => {
    // Atualizar dados do usuário com informações físicas
    const updatedUserData = { ...userData, ...physicalData }
    setUserData(updatedUserData as UserData)

    // Salvar no localStorage
    localStorage.setItem("userData", JSON.stringify(updatedUserData))

    // Marcar que não precisa mais coletar dados físicos
    localStorage.removeItem("needsPhysicalData")

    // Fechar modal
    setShowPhysicalDataModal(false)

    // Mostrar modal de tema após um delay
    setTimeout(() => {
      const hasSeenThemeModal = localStorage.getItem("hasSeenThemeModal")
      if (!hasSeenThemeModal) {
        setShowThemeModal(true)
      }
    }, 1000)
  }

  const handleThemeModalClose = () => {
    setShowThemeModal(false)
    // Marcar que o usuário já viu o modal
    localStorage.setItem("hasSeenThemeModal", "true")
  }

  if (!userData) {
    return <div>Carregando...</div>
  }

  // Calcular estatísticas baseadas nos dados reais (se disponíveis)
  const currentWeight = userData.peso ? Number.parseFloat(userData.peso) : 0
  const height = userData.altura ? Number.parseFloat(userData.altura) : 0
  const imc = currentWeight && height ? currentWeight / Math.pow(height / 100, 2) : 0
  const completedPlans = plansHistory.filter((p) => p.status === "concluido").length
  const totalPlans = plansHistory.length

  const todayGoals = [
    { icon: Droplets, label: "Água", current: 6, target: 8, unit: "copos", color: "text-blue-500" },
    { icon: Fire, label: "Calorias", current: 1200, target: 1500, unit: "kcal", color: "text-orange-500" },
    { icon: Target, label: "Exercícios", current: 2, target: 3, unit: "séries", color: "text-green-500" },
    { icon: Moon, label: "Sono", current: 7, target: 8, unit: "horas", color: "text-purple-500" },
  ]

  const recentPlans = plansHistory.slice(-2).reverse()

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-400 via-blue-500 to-purple-600 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden pb-20 transition-colors duration-500">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-black/20 dark:bg-black/40" />
      <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 dark:bg-emerald-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 dark:bg-blue-500/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />

      <div className="relative z-10">
        {/* Fixed Header */}
        <header className="fixed top-0 left-0 right-0 z-20 bg-white/10 dark:bg-gray-900/20 backdrop-blur-md p-4 sm:p-6 flex items-center justify-between shadow-lg transition-colors duration-300">
          <div className="flex items-center space-x-3">
            <Avatar className="h-10 w-10 border-2 border-white/50 dark:border-gray-300/50">
              <AvatarImage src="/placeholder.svg?height=40&width=40" alt={`${userData.nome}'s avatar`} />
              <AvatarFallback className="bg-white/20 dark:bg-gray-700/50 text-white/80 dark:text-gray-200">
                {userData.nome.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-lg font-bold text-white dark:text-gray-100">
                Olá, {userData.nome.split(" ")[0]}
                {hasPremiumAccess && <span className="ml-2 text-yellow-400">⭐</span>}
              </h1>
              <p className="text-white/80 dark:text-gray-300 text-sm">
                {userData.peso ? `Seu peso é: ${userData.peso} kg` : "Complete seu perfil"}
                {hasPremiumAccess && <span className="ml-2 text-yellow-300 text-xs">Premium</span>}
              </p>
            </div>
          </div>
          <Link href="/dashboard/perfil">
            <Button
              variant="ghost"
              className="text-white/80 dark:text-gray-300 hover:text-white dark:hover:text-white hover:bg-white/10 dark:hover:bg-gray-700/50 rounded-xl"
            >
              <Settings className="w-5 h-5" />
            </Button>
          </Link>
        </header>

        {/* Main Content - Adjusted padding for fixed header and added margin to the first card */}
        <div className="pt-[calc(4rem+16px)] sm:pt-[calc(5rem+24px)] px-6 py-8">
          {/* User Info Card - Added mt-6 for spacing */}
          <Card className="bg-white/10 dark:bg-gray-800/20 backdrop-blur-lg border-white/20 dark:border-gray-700/30 mb-6 mt-6 transition-colors duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-white dark:text-gray-100 font-semibold text-lg">Seu Perfil</h3>
                  <p className="text-white/70 dark:text-gray-300 text-sm">
                    {userData.idade ? `${userData.idade} anos` : "Idade não informada"} •
                    {userData.peso ? ` ${userData.peso}kg` : " Peso não informado"} •
                    {userData.altura ? ` ${userData.altura}cm` : " Altura não informada"}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-white dark:text-gray-100">{totalPlans}</div>
                  <div className="text-white/70 dark:text-gray-300 text-sm">planos criados</div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-white dark:text-gray-100 font-bold text-lg">{completedPlans}</div>
                  <div className="text-white/70 dark:text-gray-300 text-xs">Concluídos</div>
                </div>
                <div>
                  <div className="text-white dark:text-gray-100 font-bold text-lg">{imc ? imc.toFixed(1) : "--"}</div>
                  <div className="text-white/70 dark:text-gray-300 text-xs">IMC</div>
                </div>
                <div>
                  <div className="text-white dark:text-gray-100 font-bold text-lg">{userData.idade || "--"}</div>
                  <div className="text-white/70 dark:text-gray-300 text-xs">Anos</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Promotional Plan Section - Only show if user doesn't have premium access */}
          {!hasPremiumAccess && (
            <div className="mb-4">
              <Card className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 dark:from-yellow-600/20 dark:to-orange-600/20 backdrop-blur-lg border-yellow-400/30 dark:border-yellow-500/30 transition-colors duration-300">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center">
                        <Sparkles className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="text-white dark:text-gray-100 font-bold text-lg">Plano Premium</h3>
                        <p className="text-white/80 dark:text-gray-300 text-sm">Acesso completo por apenas R$ 9,90</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-white dark:text-gray-100">R$ 9,90</div>
                      <div className="text-white/70 dark:text-gray-300 text-xs">Pagamento único</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Premium Success Message - Only show if user has premium access */}
          {hasPremiumAccess && (
            <div className="mb-4">
              <Card className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 dark:from-green-600/20 dark:to-emerald-600/20 backdrop-blur-lg border-green-400/30 dark:border-green-500/30 transition-colors duration-300">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                        <Award className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="text-white dark:text-gray-100 font-bold text-lg">Acesso Premium Ativo! ⭐</h3>
                        <p className="text-white/80 dark:text-gray-300 text-sm">
                          Você tem acesso completo a todos os recursos
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-300">✓</div>
                      <div className="text-white/70 dark:text-gray-300 text-xs">Ativo</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Main CTA */}
          <div className="mb-8">
            <Link href="/questionario">
              <Card className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 dark:from-purple-600/20 dark:to-pink-600/20 backdrop-blur-lg border-white/20 dark:border-gray-700/30 hover:scale-105 transition-all duration-300">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-white/20 dark:bg-gray-700/30 backdrop-blur-lg rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Plus className="w-8 h-8 text-white dark:text-gray-200" />
                  </div>
                  <h2 className="text-2xl font-bold text-white dark:text-gray-100 mb-2">Gerar Novo Plano</h2>
                  <p className="text-white/80 dark:text-gray-300 mb-6">
                    Crie um plano personalizado para seus objetivos
                  </p>
                  <Button
                    size="lg"
                    className="w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 hover:bg-white/90 dark:hover:bg-gray-700 font-semibold py-4 text-lg rounded-2xl shadow-xl transition-colors duration-300"
                  >
                    <Sparkles className="w-5 h-5 mr-2" />
                    Começar Agora
                    <ChevronRight className="w-5 h-5 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </Link>
          </div>

          {/* Today's Goals */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-white dark:text-gray-100 mb-4">Metas de Hoje</h3>
            <div className="grid grid-cols-2 gap-4">
              {todayGoals.map((goal, index) => {
                const IconComponent = goal.icon
                const progress = (goal.current / goal.target) * 100
                return (
                  <Card
                    key={index}
                    className="bg-white/10 dark:bg-gray-800/20 backdrop-blur-lg border-white/20 dark:border-gray-700/30 transition-colors duration-300"
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <IconComponent className={`w-5 h-5 ${goal.color}`} />
                        <span className="text-white/60 dark:text-gray-400 text-xs">
                          {goal.current}/{goal.target}
                        </span>
                      </div>
                      <div className="mb-2">
                        <div className="text-white dark:text-gray-100 font-medium text-sm">{goal.label}</div>
                        <div className="text-white/70 dark:text-gray-300 text-xs">
                          {goal.current} de {goal.target} {goal.unit}
                        </div>
                      </div>
                      <Progress value={progress} className="h-2 bg-white/20 dark:bg-gray-700/50" />
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="mb-8">
            <div className="grid grid-cols-3 gap-4">
              <Card className="bg-white/10 dark:bg-gray-800/20 backdrop-blur-lg border-white/20 dark:border-gray-700/30 text-center transition-colors duration-300">
                <CardContent className="p-4">
                  <TrendingUp className="w-6 h-6 text-green-400 mx-auto mb-2" />
                  <div className="text-white dark:text-gray-100 font-bold text-lg">{completedPlans}</div>
                  <div className="text-white/70 dark:text-gray-300 text-xs">Planos Concluídos</div>
                </CardContent>
              </Card>

              <Card className="bg-white/10 dark:bg-gray-800/20 backdrop-blur-lg border-white/20 dark:border-gray-700/30 text-center transition-colors duration-300">
                <CardContent className="p-4">
                  <Fire className="w-6 h-6 text-orange-400 mx-auto mb-2" />
                  <div className="text-white dark:text-gray-100 font-bold text-lg">1250</div>
                  <div className="text-white/70 dark:text-gray-300 text-xs">Calorias Queimadas</div>
                </CardContent>
              </Card>

              <Card className="bg-white/10 dark:bg-gray-800/20 backdrop-blur-lg border-white/20 dark:border-gray-700/30 text-center transition-colors duration-300">
                <CardContent className="p-4">
                  <Award className="w-6 h-6 text-yellow-400 mx-auto mb-2" />
                  <div className="text-white dark:text-gray-100 font-bold text-lg">{totalPlans}</div>
                  <div className="text-white/70 dark:text-gray-300 text-xs">Total de Planos</div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Recent Plans */}
          {recentPlans.length > 0 && (
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-white dark:text-gray-100">Planos Recentes</h3>
                <Link href="/dashboard/historico">
                  <Button
                    variant="ghost"
                    className="text-white/80 dark:text-gray-300 hover:text-white dark:hover:text-white hover:bg-white/10 dark:hover:bg-gray-700/50 text-sm"
                  >
                    Ver todos
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </div>

              <div className="space-y-4">
                {recentPlans.map((plan) => (
                  <Card
                    key={plan.id}
                    className="bg-white/10 dark:bg-gray-800/20 backdrop-blur-lg border-white/20 dark:border-gray-700/30 transition-colors duration-300"
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex-1">
                          <h4 className="text-white dark:text-gray-100 font-medium text-sm">{plan.title}</h4>
                          <p className="text-white/60 dark:text-gray-400 text-xs">{plan.date}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge
                            className={`text-xs ${
                              plan.status === "ativo"
                                ? "bg-green-500/20 text-green-300 border-green-400/30"
                                : "bg-blue-500/20 text-blue-300 border-blue-400/30"
                            }`}
                          >
                            {plan.status === "ativo" ? "Ativo" : "Concluído"}
                          </Badge>
                          <ChevronRight className="w-4 h-4 text-white/40 dark:text-gray-500" />
                        </div>
                      </div>
                      <Progress value={plan.progress} className="flex-1 h-2 bg-white/20 dark:bg-gray-700/50" />
                      <span className="text-white/60 dark:text-gray-400 text-xs">{plan.progress}%</span>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Motivational Quote */}
          <div className="mb-8">
            <Card className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 dark:from-yellow-600/10 dark:to-orange-600/10 backdrop-blur-lg border-white/20 dark:border-gray-700/30 transition-colors duration-300">
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-3">💪</div>
                <p className="text-white dark:text-gray-100 font-medium text-lg mb-2">
                  "O sucesso é a soma de pequenos esforços repetidos dia após dia."
                </p>
                <p className="text-white/60 dark:text-gray-400 text-sm">Continue assim, você está indo muito bem!</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation currentPage="inicio" />

      {/* Physical Data Modal - Highest Priority */}
      <PhysicalDataModal isOpen={showPhysicalDataModal} onComplete={handlePhysicalDataComplete} />

      {/* Theme Selection Modal - Lower Priority */}
      <ThemeSelectionModal isOpen={showThemeModal} onClose={handleThemeModalClose} />
    </div>
  )
}

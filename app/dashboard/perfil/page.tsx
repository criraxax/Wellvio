"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import {
  User,
  Settings,
  Bell,
  Shield,
  HelpCircle,
  LogOut,
  Edit,
  Camera,
  Target,
  Calendar,
  Scale,
  Ruler,
  ChevronRight,
  Moon,
} from "lucide-react"
import { BottomNavigation } from "@/components/bottom-navigation"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useTheme } from "@/hooks/use-theme"

interface UserData {
  nome: string
  email: string
  idade: string
  peso: string
  altura: string
}

export default function PerfilPage() {
  const router = useRouter()
  const [isEditing, setIsEditing] = useState(false)
  const [notifications, setNotifications] = useState(true)
  const [userData, setUserData] = useState<UserData | null>(null)
  const [plansHistory, setPlansHistory] = useState<any[]>([])
  const { theme, setTheme } = useTheme()

  // Estado local para o switch (baseado no tema atual)
  const [darkModeSwitch, setDarkModeSwitch] = useState(false)

  useEffect(() => {
    // Verificar se o usuário está cadastrado
    const savedUserData = localStorage.getItem("userData")
    if (!savedUserData) {
      router.push("/cadastro")
      return
    }

    const user = JSON.parse(savedUserData)
    setUserData(user)

    // Carregar histórico de planos
    const savedHistory = localStorage.getItem("plansHistory")
    if (savedHistory) {
      setPlansHistory(JSON.parse(savedHistory))
    }

    // Carregar configurações salvas
    const savedNotifications = localStorage.getItem("notifications")
    if (savedNotifications) {
      setNotifications(savedNotifications === "true")
    }

    // Sincronizar o switch com o tema atual
    setDarkModeSwitch(theme === "dark")
  }, [router, theme])

  // Função para solicitar permissão de notificação
  const requestNotificationPermission = async () => {
    if ("Notification" in window) {
      const permission = await Notification.requestPermission()
      if (permission === "granted") {
        // Enviar notificação de teste
        new Notification("Wellvio", {
          body: "Notificações ativadas! Você receberá lembretes para manter sua rotina.",
          icon: "/favicon.ico",
        })

        // Agendar notificações diárias
        scheduleNotifications()
      }
    }
  }

  // Função para agendar notificações
  const scheduleNotifications = () => {
    // Notificação de manhã (8h)
    const morningTime = new Date()
    morningTime.setHours(8, 0, 0, 0)
    if (morningTime < new Date()) {
      morningTime.setDate(morningTime.getDate() + 1)
    }

    setTimeout(() => {
      if (notifications && "Notification" in window && Notification.permission === "granted") {
        new Notification("Wellvio - Bom dia! ☀️", {
          body: "Hora de começar o dia com energia! Que tal um copo de água?",
          icon: "/favicon.ico",
        })
      }
      // Reagendar para o próximo dia
      setInterval(
        () => {
          if (notifications && "Notification" in window && Notification.permission === "granted") {
            new Notification("Wellvio - Bom dia! ☀️", {
              body: "Hora de começar o dia com energia! Que tal um copo de água?",
              icon: "/favicon.ico",
            })
          }
        },
        24 * 60 * 60 * 1000,
      ) // 24 horas
    }, morningTime.getTime() - new Date().getTime())

    // Notificação de tarde (14h)
    const afternoonTime = new Date()
    afternoonTime.setHours(14, 0, 0, 0)
    if (afternoonTime < new Date()) {
      afternoonTime.setDate(afternoonTime.getDate() + 1)
    }

    setTimeout(() => {
      if (notifications && "Notification" in window && Notification.permission === "granted") {
        new Notification("Wellvio - Lembrete! 💪", {
          body: "Que tal fazer uma pausa para se exercitar ou beber água?",
          icon: "/favicon.ico",
        })
      }
      // Reagendar para o próximo dia
      setInterval(
        () => {
          if (notifications && "Notification" in window && Notification.permission === "granted") {
            new Notification("Wellvio - Lembrete! 💪", {
              body: "Que tal fazer uma pausa para se exercitar ou beber água?",
              icon: "/favicon.ico",
            })
          }
        },
        24 * 60 * 60 * 1000,
      )
    }, afternoonTime.getTime() - new Date().getTime())
  }

  const handleNotificationToggle = async (enabled: boolean) => {
    setNotifications(enabled)
    localStorage.setItem("notifications", enabled.toString())

    if (enabled) {
      await requestNotificationPermission()
    }
  }

  const handleDarkModeToggle = (enabled: boolean) => {
    setDarkModeSwitch(enabled)

    if (enabled) {
      setTheme("dark")
      localStorage.setItem("darkMode", "true")
    } else {
      setTheme("light")
      localStorage.setItem("darkMode", "false")
    }
  }

  if (!userData) {
    return <div>Carregando...</div>
  }

  const currentWeight = Number.parseFloat(userData.peso)
  const height = Number.parseFloat(userData.altura)
  const imc = currentWeight / Math.pow(height / 100, 2)
  const completedPlans = plansHistory.filter((p) => p.status === "concluido").length
  const totalPlans = plansHistory.length

  const achievements = [
    { icon: "🔥", title: "Primeira Semana", desc: "Completou 7 dias seguidos", unlocked: totalPlans > 0 },
    { icon: "💪", title: "Força de Vontade", desc: "Completou 3 planos", unlocked: completedPlans >= 3 },
    { icon: "🎯", title: "Meta Alcançada", desc: "Perdeu 5kg", unlocked: false },
    { icon: "⭐", title: "Estrela Brilhante", desc: "30 dias ativos", unlocked: false },
    { icon: "🏆", title: "Campeão", desc: "Completou 10 planos", unlocked: completedPlans >= 10 },
    { icon: "💎", title: "Diamante", desc: "100 dias ativos", unlocked: false },
  ]

  const menuItems = [
    {
      icon: Bell,
      title: "Notificações",
      subtitle: "Lembretes e alertas",
      hasSwitch: true,
      value: notifications,
      onChange: handleNotificationToggle,
    },
    {
      icon: Moon,
      title: "Modo Escuro",
      subtitle: "Tema da interface",
      hasSwitch: true,
      value: darkModeSwitch,
      onChange: handleDarkModeToggle,
    },
    {
      icon: Shield,
      title: "Privacidade",
      subtitle: "Configurações de dados",
      href: "/dashboard/privacidade",
    },
    {
      icon: HelpCircle,
      title: "Ajuda e Suporte",
      subtitle: "Central de ajuda",
      href: "/dashboard/suporte",
    },
    {
      icon: Settings,
      title: "Configurações",
      subtitle: "Preferências gerais",
      href: "/dashboard/configuracoes",
    },
  ]

  const handleLogout = () => {
    // Apenas limpar a sessão atual, sem remover os dados salvos
    localStorage.removeItem("currentUser")

    // Redirecionar para a página de autenticação
    router.push("/auth")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-400 via-blue-500 to-purple-600 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 relative overflow-hidden pb-20 transition-colors duration-500">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-black/20 dark:bg-black/40" />
      <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 dark:bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 dark:bg-white/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="relative z-10">
        {/* Header */}
        <header className="px-6 py-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white/20 dark:bg-white/10 backdrop-blur-lg rounded-2xl flex items-center justify-center border border-white/30 dark:border-white/20">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Perfil</h1>
                <p className="text-white/80">Suas informações</p>
              </div>
            </div>
            <Button
              variant="ghost"
              onClick={() => setIsEditing(!isEditing)}
              className="text-white/80 hover:text-white hover:bg-white/10 rounded-xl"
            >
              <Edit className="w-5 h-5" />
            </Button>
          </div>

          {/* Profile Card */}
          <Card className="bg-white/10 dark:bg-white/5 backdrop-blur-lg border-white/20 dark:border-white/10 mb-6 transition-colors duration-300">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4 mb-6">
                <div className="relative">
                  <div className="w-20 h-20 bg-gradient-to-br from-pink-400 to-purple-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold">
                    {userData.nome
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <Button
                    size="sm"
                    className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-white text-gray-900 hover:bg-white/90 p-0"
                  >
                    <Camera className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-white">{userData.nome}</h2>
                  <p className="text-white/70">{userData.email}</p>
                  <div className="flex items-center space-x-4 mt-2">
                    <Badge className="bg-purple-500/20 text-purple-300 border-purple-400/30">
                      {totalPlans > 5 ? "Avançado" : totalPlans > 2 ? "Intermediário" : "Iniciante"}
                    </Badge>
                    <div className="flex items-center space-x-1 text-white/60 text-sm">
                      <Calendar className="w-3 h-3" />
                      <span>Desde {new Date().toLocaleDateString("pt-BR", { month: "long", year: "numeric" })}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-white font-bold text-lg">{totalPlans}</div>
                  <div className="text-white/70 text-xs">Planos Criados</div>
                </div>
                <div className="text-center">
                  <div className="text-white font-bold text-lg">{completedPlans}</div>
                  <div className="text-white/70 text-xs">Planos Concluídos</div>
                </div>
                <div className="text-center">
                  <div className="text-white font-bold text-lg">{imc.toFixed(1)}</div>
                  <div className="text-white/70 text-xs">IMC Atual</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </header>

        {/* Body Info */}
        <div className="px-6 mb-8">
          <h3 className="text-xl font-bold text-white mb-4">Informações Corporais</h3>
          <div className="grid grid-cols-2 gap-4">
            <Card className="bg-white/10 dark:bg-white/5 backdrop-blur-lg border-white/20 dark:border-white/10 transition-colors duration-300">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <Scale className="w-5 h-5 text-blue-400" />
                  <span className="text-white/70 text-sm">Peso Atual</span>
                </div>
                <div className="text-white font-bold text-xl">{userData.peso}kg</div>
                <div className="text-white/60 text-xs">Registrado no cadastro</div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 dark:bg-white/5 backdrop-blur-lg border-white/20 dark:border-white/10 transition-colors duration-300">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <Ruler className="w-5 h-5 text-green-400" />
                  <span className="text-white/70 text-sm">Altura</span>
                </div>
                <div className="text-white font-bold text-xl">{userData.altura}cm</div>
                <div className="text-white/60 text-xs">IMC: {imc.toFixed(1)}</div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 dark:bg-white/5 backdrop-blur-lg border-white/20 dark:border-white/10 transition-colors duration-300">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <User className="w-5 h-5 text-purple-400" />
                  <span className="text-white/70 text-sm">Idade</span>
                </div>
                <div className="text-white font-bold text-xl">{userData.idade} anos</div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 dark:bg-white/5 backdrop-blur-lg border-white/20 dark:border-white/10 transition-colors duration-300">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <Target className="w-5 h-5 text-orange-400" />
                  <span className="text-white/70 text-sm">Planos</span>
                </div>
                <div className="text-white font-bold text-xl">{totalPlans}</div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Achievements */}
        <div className="px-6 mb-8">
          <h3 className="text-xl font-bold text-white mb-4">Conquistas</h3>
          <div className="grid grid-cols-3 gap-3">
            {achievements.map((achievement, index) => (
              <Card
                key={index}
                className={`${
                  achievement.unlocked
                    ? "bg-white/10 dark:bg-white/5 backdrop-blur-lg border-white/20 dark:border-white/10"
                    : "bg-white/5 dark:bg-white/2 backdrop-blur-lg border-white/10 dark:border-white/5"
                } text-center transition-colors duration-300`}
              >
                <CardContent className="p-4">
                  <div className={`text-2xl mb-2 ${!achievement.unlocked && "grayscale opacity-50"}`}>
                    {achievement.icon}
                  </div>
                  <div className={`text-xs font-medium ${achievement.unlocked ? "text-white" : "text-white/50"}`}>
                    {achievement.title}
                  </div>
                  <div className={`text-xs ${achievement.unlocked ? "text-white/70" : "text-white/30"}`}>
                    {achievement.desc}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Settings Menu */}
        <div className="px-6 mb-8">
          <h3 className="text-xl font-bold text-white mb-4">Configurações</h3>
          <div className="space-y-3">
            {menuItems.map((item, index) => {
              const IconComponent = item.icon
              return (
                <Card
                  key={index}
                  className="bg-white/10 dark:bg-white/5 backdrop-blur-lg border-white/20 dark:border-white/10 transition-colors duration-300"
                >
                  <CardContent className="p-4">
                    {item.href ? (
                      <Link href={item.href}>
                        <div className="flex items-center justify-between cursor-pointer">
                          <div className="flex items-center space-x-3">
                            <IconComponent className="w-5 h-5 text-white/70" />
                            <div>
                              <div className="text-white font-medium">{item.title}</div>
                              <div className="text-white/60 text-sm">{item.subtitle}</div>
                            </div>
                          </div>
                          <ChevronRight className="w-5 h-5 text-white/40" />
                        </div>
                      </Link>
                    ) : (
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <IconComponent className="w-5 h-5 text-white/70" />
                          <div>
                            <div className="text-white font-medium">{item.title}</div>
                            <div className="text-white/60 text-sm">{item.subtitle}</div>
                          </div>
                        </div>
                        {item.hasSwitch && <Switch checked={item.value} onCheckedChange={item.onChange} />}
                      </div>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Logout */}
        <div className="px-6 mb-8">
          <Button
            variant="ghost"
            onClick={handleLogout}
            className="w-full bg-red-500/10 text-red-300 hover:bg-red-500/20 border border-red-500/20 rounded-2xl py-4"
          >
            <LogOut className="w-5 h-5 mr-2" />
            Sair da Conta
          </Button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation currentPage="perfil" />
    </div>
  )
}

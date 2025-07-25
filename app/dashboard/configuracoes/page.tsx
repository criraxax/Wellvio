"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Settings, Bell, Moon, Globe, Volume2, Smartphone, Download, Trash2, RefreshCw } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

interface ConfigData {
  notifications: boolean
  darkMode: boolean
  language: string
  soundEnabled: boolean
  autoBackup: boolean
  dataRetention: string
  reminderFrequency: string
  userName: string
}

export default function ConfiguracoesPage() {
  const router = useRouter()
  const [config, setConfig] = useState<ConfigData>({
    notifications: true,
    darkMode: false,
    language: "pt-BR",
    soundEnabled: true,
    autoBackup: false,
    dataRetention: "1-year",
    reminderFrequency: "daily",
    userName: "",
  })

  const [userData, setUserData] = useState<any>(null)

  useEffect(() => {
    // Carregar dados do usuário
    const savedUserData = localStorage.getItem("userData")
    if (savedUserData) {
      const user = JSON.parse(savedUserData)
      setUserData(user)
      setConfig((prev) => ({ ...prev, userName: user.nome }))
    }

    // Carregar configurações salvas
    const savedConfig = localStorage.getItem("appConfig")
    if (savedConfig) {
      const parsedConfig = JSON.parse(savedConfig)
      setConfig((prev) => ({ ...prev, ...parsedConfig }))
    }

    // Aplicar modo escuro se estiver ativo
    const savedDarkMode = localStorage.getItem("darkMode")
    if (savedDarkMode === "true") {
      document.documentElement.classList.add("dark")
      setConfig((prev) => ({ ...prev, darkMode: true }))
    }
  }, [])

  const updateConfig = (key: keyof ConfigData, value: any) => {
    const newConfig = { ...config, [key]: value }
    setConfig(newConfig)

    // Salvar no localStorage
    localStorage.setItem("appConfig", JSON.stringify(newConfig))

    // Aplicar mudanças específicas
    if (key === "darkMode") {
      localStorage.setItem("darkMode", value.toString())
      if (value) {
        document.documentElement.classList.add("dark")
      } else {
        document.documentElement.classList.remove("dark")
      }
    }

    if (key === "notifications") {
      localStorage.setItem("notifications", value.toString())
    }
  }

  const handleExportData = () => {
    const allData = {
      userData: JSON.parse(localStorage.getItem("userData") || "{}"),
      plansHistory: JSON.parse(localStorage.getItem("plansHistory") || "[]"),
      config: config,
      exportDate: new Date().toISOString(),
    }

    const dataStr = JSON.stringify(allData, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)

    const link = document.createElement("a")
    link.href = url
    link.download = `Wellvio-backup-${new Date().toISOString().split("T")[0]}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const handleClearData = () => {
    if (confirm("Tem certeza que deseja apagar todos os dados? Esta ação não pode ser desfeita.")) {
      localStorage.clear()
      alert("Todos os dados foram apagados. Você será redirecionado para a página inicial.")
      router.push("/")
    }
  }

  const handleResetConfig = () => {
    if (confirm("Deseja restaurar as configurações padrão?")) {
      const defaultConfig: ConfigData = {
        notifications: true,
        darkMode: false,
        language: "pt-BR",
        soundEnabled: true,
        autoBackup: false,
        dataRetention: "1-year",
        reminderFrequency: "daily",
        userName: userData?.nome || "",
      }

      setConfig(defaultConfig)
      localStorage.setItem("appConfig", JSON.stringify(defaultConfig))
      localStorage.setItem("darkMode", "false")
      localStorage.setItem("notifications", "true")
      document.documentElement.classList.remove("dark")

      alert("Configurações restauradas com sucesso!")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-400 via-blue-500 to-purple-600 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-black/20 dark:bg-black/40" />
      <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 dark:bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 dark:bg-white/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="relative z-10 min-h-screen">
        {/* Header */}
        <header className="px-6 py-8">
          <div className="flex items-center space-x-3 mb-6">
            <Link href="/dashboard/perfil">
              <Button variant="ghost" className="text-white/80 hover:text-white hover:bg-white/10 rounded-xl p-2">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div className="w-12 h-12 bg-white/20 dark:bg-white/10 backdrop-blur-lg rounded-2xl flex items-center justify-center border border-white/30 dark:border-white/20">
              <Settings className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Configurações</h1>
              <p className="text-white/80">Personalize sua experiência</p>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="px-6 pb-8 space-y-6">
          {/* Perfil */}
          <Card className="bg-white/10 dark:bg-white/5 backdrop-blur-lg border-white/20 dark:border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Smartphone className="w-5 h-5 mr-2 text-blue-400" />
                Perfil do Usuário
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="userName" className="text-white/80">
                  Nome de Exibição
                </Label>
                <Input
                  id="userName"
                  value={config.userName}
                  onChange={(e) => updateConfig("userName", e.target.value)}
                  className="mt-2 bg-white/10 border-white/20 text-white placeholder:text-white/50 rounded-xl"
                  placeholder="Seu nome"
                />
              </div>
            </CardContent>
          </Card>

          {/* Notificações */}
          <Card className="bg-white/10 dark:bg-white/5 backdrop-blur-lg border-white/20 dark:border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Bell className="w-5 h-5 mr-2 text-green-400" />
                Notificações
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-white font-medium">Ativar Notificações</div>
                  <div className="text-white/60 text-sm">Receber lembretes e alertas</div>
                </div>
                <Switch
                  checked={config.notifications}
                  onCheckedChange={(value) => updateConfig("notifications", value)}
                />
              </div>

              <div>
                <Label className="text-white/80">Frequência dos Lembretes</Label>
                <Select
                  value={config.reminderFrequency}
                  onValueChange={(value) => updateConfig("reminderFrequency", value)}
                >
                  <SelectTrigger className="mt-2 bg-white/10 border-white/20 text-white rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daily">Diário</SelectItem>
                    <SelectItem value="weekly">Semanal</SelectItem>
                    <SelectItem value="monthly">Mensal</SelectItem>
                    <SelectItem value="never">Nunca</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Aparência */}
          <Card className="bg-white/10 dark:bg-white/5 backdrop-blur-lg border-white/20 dark:border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Moon className="w-5 h-5 mr-2 text-purple-400" />
                Aparência
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-white font-medium">Modo Escuro</div>
                  <div className="text-white/60 text-sm">Tema escuro para os olhos</div>
                </div>
                <Switch checked={config.darkMode} onCheckedChange={(value) => updateConfig("darkMode", value)} />
              </div>

              <div>
                <Label className="text-white/80">Idioma</Label>
                <Select value={config.language} onValueChange={(value) => updateConfig("language", value)}>
                  <SelectTrigger className="mt-2 bg-white/10 border-white/20 text-white rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pt-BR">Português (Brasil)</SelectItem>
                    <SelectItem value="en-US">English (US)</SelectItem>
                    <SelectItem value="es-ES">Español</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Som e Vibração */}
          <Card className="bg-white/10 dark:bg-white/5 backdrop-blur-lg border-white/20 dark:border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Volume2 className="w-5 h-5 mr-2 text-orange-400" />
                Som e Vibração
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-white font-medium">Sons do App</div>
                  <div className="text-white/60 text-sm">Tocar sons nas notificações</div>
                </div>
                <Switch
                  checked={config.soundEnabled}
                  onCheckedChange={(value) => updateConfig("soundEnabled", value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Dados e Privacidade */}
          <Card className="bg-white/10 dark:bg-white/5 backdrop-blur-lg border-white/20 dark:border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Globe className="w-5 h-5 mr-2 text-cyan-400" />
                Dados e Privacidade
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-white font-medium">Backup Automático</div>
                  <div className="text-white/60 text-sm">Salvar dados automaticamente</div>
                </div>
                <Switch checked={config.autoBackup} onCheckedChange={(value) => updateConfig("autoBackup", value)} />
              </div>

              <div>
                <Label className="text-white/80">Retenção de Dados</Label>
                <Select value={config.dataRetention} onValueChange={(value) => updateConfig("dataRetention", value)}>
                  <SelectTrigger className="mt-2 bg-white/10 border-white/20 text-white rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1-month">1 Mês</SelectItem>
                    <SelectItem value="6-months">6 Meses</SelectItem>
                    <SelectItem value="1-year">1 Ano</SelectItem>
                    <SelectItem value="forever">Para Sempre</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Ações de Dados */}
          <Card className="bg-white/10 dark:bg-white/5 backdrop-blur-lg border-white/20 dark:border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Download className="w-5 h-5 mr-2 text-yellow-400" />
                Gerenciar Dados
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-3">
                <Button
                  onClick={handleExportData}
                  className="w-full bg-blue-500/20 hover:bg-blue-500/30 text-white border border-blue-400/30 rounded-xl py-3"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Exportar Todos os Dados
                </Button>

                <Button
                  onClick={handleResetConfig}
                  className="w-full bg-orange-500/20 hover:bg-orange-500/30 text-white border border-orange-400/30 rounded-xl py-3"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Restaurar Configurações
                </Button>

                <Button
                  onClick={handleClearData}
                  className="w-full bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-400/30 rounded-xl py-3"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Apagar Todos os Dados
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Informações do App */}
          <Card className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 backdrop-blur-lg border-white/20 dark:border-white/10">
            <CardContent className="p-6 text-center">
              <h3 className="text-white font-bold text-lg mb-3">Wellvio</h3>
              <div className="space-y-2 text-white/80 text-sm">
                <p>
                  <strong>Versão:</strong> 1.0.0
                </p>
                <p>
                  <strong>Última Atualização:</strong> {new Date().toLocaleDateString("pt-BR")}
                </p>
                <p>
                  <strong>Desenvolvido com:</strong> Muito amor ❤️
                </p>
              </div>
              <div className="mt-4 p-3 bg-white/10 rounded-xl">
                <p className="text-white/70 text-xs">© 2024 Wellvio. Todos os direitos reservados.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

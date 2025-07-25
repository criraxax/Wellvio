"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  Search,
  Calendar,
  Utensils,
  Dumbbell,
  Target,
  Download,
  Eye,
  Clock,
  TrendingUp,
  CheckCircle,
  X,
  Edit,
  Save,
  Minus,
  Plus,
} from "lucide-react"
import Link from "next/link"
import { BottomNavigation } from "@/components/bottom-navigation"
import { useTheme } from "@/hooks/use-theme"

export default function HistoricoPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("todos")
  const [plansHistory, setPlansHistory] = useState<any[]>([])
  const [selectedPlan, setSelectedPlan] = useState<any>(null)
  const [showPlanModal, setShowPlanModal] = useState(false)
  const [editingWeightId, setEditingWeightId] = useState<number | null>(null)
  const [tempWeightValue, setTempWeightValue] = useState("")
  const { isDark } = useTheme()

  useEffect(() => {
    // Carregar histórico do localStorage
    const savedHistory = localStorage.getItem("plansHistory")
    if (savedHistory) {
      setPlansHistory(JSON.parse(savedHistory))
    }
  }, [])

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "alimentacao":
        return <Utensils className="w-4 h-4" />
      case "treino":
        return <Dumbbell className="w-4 h-4" />
      case "ambos":
        return <Target className="w-4 h-4" />
      default:
        return <Target className="w-4 h-4" />
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "alimentacao":
        return "Alimentação"
      case "treino":
        return "Treino"
      case "ambos":
        return "Completo"
      default:
        return "Completo"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "ativo":
        return "bg-green-500/20 text-green-300 border-green-400/30"
      case "concluido":
        return "bg-blue-500/20 text-blue-300 border-blue-400/30"
      case "pausado":
        return "bg-yellow-500/20 text-yellow-300 border-yellow-400/30"
      default:
        return "bg-gray-500/20 text-gray-300 border-gray-400/30"
    }
  }

  const filteredPlans = plansHistory.filter((plan) => {
    const matchesSearch = plan.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterType === "todos" || plan.type === filterType
    return matchesSearch && matchesFilter
  })

  const totalPlans = plansHistory.length
  const completedPlans = plansHistory.filter((p) => p.status === "concluido").length
  const totalWeightLoss = plansHistory.reduce((acc, plan) => acc + (plan.weightLoss || 0), 0)

  const handleCompletePlan = (planId: number) => {
    const updatedHistory = plansHistory.map((plan) =>
      plan.id === planId
        ? { ...plan, status: "concluido", progress: 100, completedAt: new Date().toLocaleDateString("pt-BR") }
        : plan,
    )

    setPlansHistory(updatedHistory)
    localStorage.setItem("plansHistory", JSON.stringify(updatedHistory))
  }

  const handleViewPlan = (plan: any) => {
    setSelectedPlan(plan)
    setShowPlanModal(true)
  }

  const handleDownloadPlan = (plan: any) => {
    const content =
      plan.content ||
      `Plano: ${plan.title}\nCriado em: ${plan.createdAt}\nTipo: ${getTypeLabel(plan.type)}\nStatus: ${plan.status}`

    const element = document.createElement("a")
    const file = new Blob([content], { type: "text/plain;charset=utf-8" })
    element.href = URL.createObjectURL(file)
    element.download = `${plan.title.replace(/[^a-zA-Z0-9]/g, "_")}.txt`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const handleEditWeight = (planId: number, currentWeight: number) => {
    setEditingWeightId(planId)
    setTempWeightValue((currentWeight || 0).toFixed(1))
  }

  const handleSaveWeight = (planId: number) => {
    const newWeight = Number.parseFloat(tempWeightValue) || 0
    const updatedHistory = plansHistory.map((plan) => (plan.id === planId ? { ...plan, weightLoss: newWeight } : plan))

    setPlansHistory(updatedHistory)
    localStorage.setItem("plansHistory", JSON.stringify(updatedHistory))
    setEditingWeightId(null)
    setTempWeightValue("")
  }

  const handleCancelEdit = () => {
    setEditingWeightId(null)
    setTempWeightValue("")
  }

  const adjustWeight = (increment: number) => {
    const currentValue = Number.parseFloat(tempWeightValue) || 0
    const newValue = Math.max(-50, Math.min(50, currentValue + increment)) // Limita entre -50kg e +50kg
    setTempWeightValue(newValue.toFixed(1))
  }

  return (
    <div
      className={`min-h-screen relative overflow-hidden pb-20 ${
        isDark
          ? "bg-gradient-to-br from-gray-900 via-gray-800 to-black"
          : "bg-gradient-to-br from-emerald-400 via-blue-500 to-purple-600"
      }`}
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-black/20" />
      <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="relative z-10">
        {/* Header */}
        <header className="px-6 py-8">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center border border-white/30">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Histórico</h1>
              <p className="text-white/80">Seus planos anteriores</p>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <Card className="bg-white/10 backdrop-blur-lg border-white/20 text-center">
              <CardContent className="p-4">
                <div className="text-white font-bold text-xl">{totalPlans}</div>
                <div className="text-white/70 text-xs">Total de Planos</div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-lg border-white/20 text-center">
              <CardContent className="p-4">
                <div className="text-white font-bold text-xl">{completedPlans}</div>
                <div className="text-white/70 text-xs">Concluídos</div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-lg border-white/20 text-center">
              <CardContent className="p-4">
                <div className="text-white font-bold text-xl">{Math.abs(totalWeightLoss).toFixed(1)}kg</div>
                <div className="text-white/70 text-xs">{totalWeightLoss >= 0 ? "Perdidos" : "Ganhos"}</div>
              </CardContent>
            </Card>
          </div>

          {/* Search and Filter */}
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50 w-5 h-5" />
              <Input
                placeholder="Buscar planos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/50 rounded-2xl backdrop-blur-lg"
              />
            </div>

            <div className="flex space-x-2">
              {[
                { value: "todos", label: "Todos" },
                { value: "alimentacao", label: "Alimentação" },
                { value: "treino", label: "Treino" },
                { value: "ambos", label: "Completo" },
              ].map((filter) => (
                <Button
                  key={filter.value}
                  variant={filterType === filter.value ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setFilterType(filter.value)}
                  className={`rounded-full text-sm ${
                    filterType === filter.value
                      ? "bg-white text-gray-900"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {filter.label}
                </Button>
              ))}
            </div>
          </div>
        </header>

        {/* Plans List */}
        <div className="px-6 space-y-4">
          {filteredPlans.map((plan) => (
            <Card key={plan.id} className="bg-white/10 backdrop-blur-lg border-white/20">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="text-white">{getTypeIcon(plan.type)}</div>
                      <h3 className="text-white font-semibold">{plan.title}</h3>
                    </div>
                    <div className="flex items-center space-x-4 text-white/60 text-sm">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>{plan.createdAt}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{plan.duration} dias</span>
                      </div>
                    </div>
                  </div>
                  <Badge className={getStatusColor(plan.status)}>
                    {plan.status === "ativo" ? "Ativo" : plan.status === "concluido" ? "Concluído" : "Pausado"}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-white/5 rounded-xl p-3">
                    <div className="flex items-center space-x-2 mb-1">
                      <TrendingUp className="w-4 h-4 text-green-400" />
                      <span className="text-white/70 text-sm">Progresso</span>
                    </div>
                    <div className="text-white font-semibold">{plan.progress}%</div>
                  </div>

                  <div className="bg-white/5 rounded-xl p-3">
                    <div className="flex items-center space-x-2 mb-1">
                      <Target className="w-4 h-4 text-blue-400" />
                      <span className="text-white/70 text-sm">Resultado</span>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleEditWeight(plan.id, plan.weightLoss || 0)}
                        className="p-1 h-auto text-white/50 hover:text-white hover:bg-white/10 rounded-md"
                      >
                        <Edit className="w-3 h-3" />
                      </Button>
                    </div>

                    {editingWeightId === plan.id ? (
                      <div className="space-y-2">
                        <div className="flex items-center space-x-1">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => adjustWeight(-0.1)}
                            className="p-1 h-6 w-6 text-white/70 hover:text-white hover:bg-white/10 rounded-md"
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <Input
                            type="number"
                            step="0.1"
                            value={tempWeightValue}
                            onChange={(e) => setTempWeightValue(e.target.value)}
                            className="h-6 text-xs bg-white/10 border-white/20 text-white text-center px-1"
                            style={{ width: "60px" }}
                          />
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => adjustWeight(0.1)}
                            className="p-1 h-6 w-6 text-white/70 hover:text-white hover:bg-white/10 rounded-md"
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                        </div>
                        <div className="flex space-x-1">
                          <Button
                            size="sm"
                            onClick={() => handleSaveWeight(plan.id)}
                            className="h-6 px-2 text-xs bg-green-500/20 text-green-300 hover:bg-green-500/30 border border-green-400/30 rounded-md"
                          >
                            <Save className="w-3 h-3 mr-1" />
                            Salvar
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={handleCancelEdit}
                            className="h-6 px-2 text-xs text-white/70 hover:text-white hover:bg-white/10 rounded-md"
                          >
                            <X className="w-3 h-3 mr-1" />
                            Cancelar
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="text-white font-semibold">
                        {plan.weightLoss >= 0 ? `-${plan.weightLoss}kg` : `+${Math.abs(plan.weightLoss)}kg`}
                      </div>
                    )}
                  </div>
                </div>

                {plan.rating && (
                  <div className="flex items-center space-x-2 mb-4">
                    <span className="text-white/70 text-sm">Avaliação:</span>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className={`text-lg ${i < plan.rating ? "text-yellow-400" : "text-white/20"}`}>
                          ⭐
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex space-x-3">
                  <Button
                    size="sm"
                    onClick={() => handleViewPlan(plan)}
                    className="flex-1 bg-white/10 backdrop-blur-lg text-white hover:bg-white/20 rounded-xl"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Visualizar
                  </Button>

                  {plan.status === "ativo" && (
                    <Button
                      size="sm"
                      onClick={() => handleCompletePlan(plan.id)}
                      className="flex-1 bg-green-500/20 backdrop-blur-lg text-green-300 hover:bg-green-500/30 rounded-xl border border-green-400/30"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Concluir
                    </Button>
                  )}

                  <Button
                    size="sm"
                    onClick={() => handleDownloadPlan(plan)}
                    className="bg-white/10 backdrop-blur-lg text-white hover:bg-white/20 rounded-xl px-3"
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}

          {filteredPlans.length === 0 && (
            <Card className="bg-white/10 backdrop-blur-lg border-white/20">
              <CardContent className="p-8 text-center">
                <Calendar className="w-12 h-12 text-white/40 mx-auto mb-4" />
                <h3 className="text-white font-semibold mb-2">Nenhum plano encontrado</h3>
                <p className="text-white/60 text-sm mb-4">
                  {searchTerm ? "Tente buscar com outros termos" : "Você ainda não criou nenhum plano"}
                </p>
                <Link href="/questionario">
                  <Button className="bg-white text-gray-900 hover:bg-white/90 rounded-xl">Criar Primeiro Plano</Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Modal de Visualização do Plano */}
      <Dialog open={showPlanModal} onOpenChange={setShowPlanModal}>
        <DialogContent
          className={`sm:max-w-4xl max-h-[80vh] backdrop-blur-lg border-0 rounded-3xl ${
            isDark ? "bg-gray-900/95 border-gray-700/50" : "bg-white/95 border-white/20"
          }`}
        >
          <DialogHeader className="flex flex-row items-center justify-between">
            <DialogTitle className={`text-2xl ${isDark ? "text-white" : "text-gray-800"}`}>
              {selectedPlan?.title}
            </DialogTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowPlanModal(false)}
              className={`rounded-full ${isDark ? "text-white hover:bg-white/10" : "text-gray-600 hover:bg-gray-100"}`}
            >
              <X className="w-4 h-4" />
            </Button>
          </DialogHeader>

          <div className="overflow-y-auto max-h-[60vh] pr-4">
            {selectedPlan && (
              <div className="space-y-6">
                {/* Info do Plano */}
                <div
                  className={`flex items-center justify-between p-4 rounded-2xl ${
                    isDark
                      ? "bg-gradient-to-r from-gray-800/50 to-gray-700/50"
                      : "bg-gradient-to-r from-blue-50 to-purple-50"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`${isDark ? "text-blue-400" : "text-blue-600"}`}>
                      {getTypeIcon(selectedPlan.type)}
                    </div>
                    <div>
                      <h3 className={`font-semibold ${isDark ? "text-white" : "text-gray-800"}`}>
                        {getTypeLabel(selectedPlan.type)}
                      </h3>
                      <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                        Criado em {selectedPlan.createdAt}
                      </p>
                    </div>
                  </div>
                  <Badge className={`${getStatusColor(selectedPlan.status)} border`}>
                    {selectedPlan.status === "ativo"
                      ? "Ativo"
                      : selectedPlan.status === "concluido"
                        ? "Concluído"
                        : "Pausado"}
                  </Badge>
                </div>

                {/* Conteúdo do Plano */}
                <div className={`rounded-2xl p-6 ${isDark ? "bg-gray-800/50" : "bg-gray-50"}`}>
                  <h4 className={`font-semibold mb-4 ${isDark ? "text-white" : "text-gray-800"}`}>Conteúdo do Plano</h4>
                  <div className="prose max-w-none">
                    <pre
                      className={`whitespace-pre-wrap font-sans text-sm leading-relaxed p-4 rounded-xl border ${
                        isDark
                          ? "text-gray-300 bg-gray-900/50 border-gray-700"
                          : "text-gray-700 bg-white border-gray-200"
                      }`}
                    >
                      {selectedPlan.content ||
                        `Plano: ${selectedPlan.title}\nCriado em: ${selectedPlan.createdAt}\nTipo: ${getTypeLabel(selectedPlan.type)}\nStatus: ${selectedPlan.status}\n\nConteúdo do plano não disponível.`}
                    </pre>
                  </div>
                </div>

                {/* Ações */}
                <div className="flex space-x-3 pt-4">
                  <Button
                    onClick={() => handleDownloadPlan(selectedPlan)}
                    className="flex-1 bg-blue-500 hover:bg-blue-600 text-white rounded-xl"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Baixar TXT
                  </Button>

                  {selectedPlan.status === "ativo" && (
                    <Button
                      onClick={() => {
                        handleCompletePlan(selectedPlan.id)
                        setShowPlanModal(false)
                      }}
                      className="flex-1 bg-green-500 hover:bg-green-600 text-white rounded-xl"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Marcar como Concluído
                    </Button>
                  )}
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Bottom Navigation */}
      <BottomNavigation currentPage="historico" />
    </div>
  )
}

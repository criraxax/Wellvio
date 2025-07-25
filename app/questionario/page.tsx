"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  Target,
  Dumbbell,
  Utensils,
  Home,
  MapPin,
  Clock,
  User,
  Scale,
  CheckCircle,
} from "lucide-react"
import { useRouter } from "next/navigation"
import { PaymentModal } from "@/components/payment-modal"
import { useTheme } from "@/hooks/use-theme"
import { useToast } from "@/hooks/use-toast" // Import useToast

interface FormData {
  nome: string
  idade: string
  peso: string
  altura: string
  objetivo: string
  tipoPlano: string
  localTreino?: string
  tipoTreino?: string
  alimentosPreferidos?: string
  restricoes?: string
  tempoDisponivel?: string
}

export default function QuestionarioPage() {
  const router = useRouter()
  const { isDark, mounted } = useTheme()
  const { toast } = useToast() // Initialize useToast
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<FormData>({
    nome: "",
    idade: "",
    peso: "",
    altura: "",
    objetivo: "",
    tipoPlano: "",
  })

  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [hasPaid, setHasPaid] = useState(false)

  useEffect(() => {
    const paid = localStorage.getItem("hasPaid")
    setHasPaid(paid === "true")
  }, [])

  const totalSteps = formData.tipoPlano === "ambos" ? 6 : formData.tipoPlano ? 5 : 4
  const progress = (currentStep / totalSteps) * 100

  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const validateStep = (step: number) => {
    switch (step) {
      case 1:
        return formData.nome.trim() !== "" && formData.idade.trim() !== ""
      case 2:
        return formData.peso.trim() !== "" && formData.altura.trim() !== ""
      case 3:
        return formData.objetivo.trim() !== ""
      case 4:
        return formData.tipoPlano.trim() !== ""
      case 5:
        if (formData.tipoPlano === "treino" || formData.tipoPlano === "ambos") {
          return formData.localTreino?.trim() !== "" && formData.tempoDisponivel?.trim() !== ""
        } else if (formData.tipoPlano === "alimentacao") {
          return formData.alimentosPreferidos?.trim() !== "" && formData.restricoes?.trim() !== ""
        }
        return false // Should not happen if tipoPlano is set
      case 6: // Only for "ambos" plan, which is the food preferences part
        return formData.alimentosPreferidos?.trim() !== "" && formData.restricoes?.trim() !== ""
      default:
        return true
    }
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      if (currentStep < totalSteps) {
        setCurrentStep(currentStep + 1)
      }
    } else {
      toast({
        title: "Campos incompletos",
        description: "Por favor, preencha todos os campos obrigatórios para continuar.",
        variant: "destructive",
      })
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const goToMainMenu = () => {
    router.push("/dashboard")
  }

  const handleSubmit = () => {
    if (!validateStep(currentStep)) {
      toast({
        title: "Campos incompletos",
        description: "Por favor, preencha todos os campos obrigatórios para gerar seu plano.",
        variant: "destructive",
      })
      return
    }

    // Verificar se é a primeira vez criando um plano e se não pagou ainda
    const existingHistory = JSON.parse(localStorage.getItem("plansHistory") || "[]")

    if (existingHistory.length === 0 && !hasPaid) {
      setShowPaymentModal(true)
      return
    }

    // Se já pagou ou não é o primeiro plano, continuar normalmente
    localStorage.setItem("formData", JSON.stringify(formData))
    router.push("/plano")
  }

  const handlePaymentSuccess = () => {
    setHasPaid(true)
    localStorage.setItem("formData", JSON.stringify(formData))
    router.push("/plano")
  }

  const handlePaymentCancel = () => {
    setShowPaymentModal(false)
    router.push("/dashboard")
  }

  const getStepColor = () => {
    if (isDark) {
      const darkColors = [
        "from-gray-900 via-gray-800 to-gray-900",
        "from-slate-900 via-slate-800 to-slate-900",
        "from-zinc-900 via-zinc-800 to-zinc-900",
        "from-neutral-900 via-neutral-800 to-neutral-900",
        "from-stone-900 via-stone-800 to-stone-900",
        "from-gray-900 via-slate-800 to-zinc-900",
        "from-slate-900 via-gray-800 to-neutral-900",
      ]
      return darkColors[(currentStep - 1) % darkColors.length]
    } else {
      const lightColors = [
        "from-blue-500 to-purple-600",
        "from-green-500 to-blue-500",
        "from-purple-500 to-pink-500",
        "from-pink-500 to-red-500",
        "from-orange-500 to-pink-500",
        "from-teal-500 to-blue-500",
        "from-indigo-500 to-purple-500",
      ]
      return lightColors[(currentStep - 1) % lightColors.length]
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <div
                className={`w-16 h-16 ${isDark ? "bg-gray-800/50" : "bg-gradient-to-br from-blue-500 to-purple-600"} rounded-2xl flex items-center justify-center mx-auto mb-4 ${isDark ? "border border-gray-700" : ""}`}
              >
                <User className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Olá! 👋</h2>
              <p className="text-white/80 text-lg">Vamos nos conhecer melhor</p>
            </div>

            <div className="space-y-6">
              <div>
                <Label htmlFor="nome" className="text-white text-base sm:text-lg font-medium mb-3 block">
                  Qual é o seu nome?
                </Label>
                <div className="relative">
                  <Input
                    id="nome"
                    placeholder="Digite seu nome"
                    value={formData.nome}
                    onChange={(e) => updateFormData("nome", e.target.value)}
                    className={`${isDark ? "bg-gray-800/30 border-gray-600/30" : "bg-white/10 border-white/20"} text-white placeholder:text-white/50 text-base sm:text-lg py-3 sm:py-4 rounded-2xl backdrop-blur-lg pr-12 ${
                      formData.nome ? "border-green-400 bg-green-500/10" : ""
                    }`}
                  />
                  {formData.nome && (
                    <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-green-400" />
                  )}
                </div>
              </div>

              <div>
                <Label htmlFor="idade" className="text-white text-base sm:text-lg font-medium mb-3 block">
                  Quantos anos você tem?
                </Label>
                <div className="relative">
                  <Input
                    id="idade"
                    type="number"
                    placeholder="Ex: 30"
                    value={formData.idade}
                    onChange={(e) => updateFormData("idade", e.target.value)}
                    className={`${isDark ? "bg-gray-800/30 border-gray-600/30" : "bg-white/10 border-white/20"} text-white placeholder:text-white/50 text-base sm:text-lg py-3 sm:py-4 rounded-2xl backdrop-blur-lg pr-12 ${
                      formData.idade ? "border-green-400 bg-green-500/10" : ""
                    }`}
                  />
                  {formData.idade && (
                    <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-green-400" />
                  )}
                </div>
              </div>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <div
                className={`w-16 h-16 ${isDark ? "bg-gray-800/50" : "bg-gradient-to-br from-green-500 to-blue-500"} rounded-2xl flex items-center justify-center mx-auto mb-4 ${isDark ? "border border-gray-700" : ""}`}
              >
                <Scale className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Seus Dados</h2>
              <p className="text-white/80 text-lg">Precisamos conhecer seu perfil atual</p>
            </div>

            <div className="space-y-6">
              <div>
                <Label htmlFor="peso" className="text-white text-base sm:text-lg font-medium mb-3 block">
                  Peso atual (kg)
                </Label>
                <div className="relative">
                  <Input
                    id="peso"
                    type="number"
                    placeholder="Ex: 75"
                    value={formData.peso}
                    onChange={(e) => updateFormData("peso", e.target.value)}
                    className={`${isDark ? "bg-gray-800/30 border-gray-600/30" : "bg-white/10 border-white/20"} text-white placeholder:text-white/50 text-base sm:text-lg py-3 sm:py-4 rounded-2xl backdrop-blur-lg pr-12 ${
                      formData.peso ? "border-green-400 bg-green-500/10" : ""
                    }`}
                  />
                  {formData.peso && (
                    <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-green-400" />
                  )}
                </div>
              </div>

              <div>
                <Label htmlFor="altura" className="text-white text-base sm:text-lg font-medium mb-3 block">
                  Altura (cm)
                </Label>
                <div className="relative">
                  <Input
                    id="altura"
                    type="number"
                    placeholder="Ex: 170"
                    value={formData.altura}
                    onChange={(e) => updateFormData("altura", e.target.value)}
                    className={`${isDark ? "bg-gray-800/30 border-gray-600/30" : "bg-white/10 border-white/20"} text-white placeholder:text-white/50 text-base sm:text-lg py-3 sm:py-4 rounded-2xl backdrop-blur-lg pr-12 ${
                      formData.altura ? "border-green-400 bg-green-500/10" : ""
                    }`}
                  />
                  {formData.altura && (
                    <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-green-400" />
                  )}
                </div>
              </div>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <div
                className={`w-16 h-16 ${isDark ? "bg-gray-800/50" : "bg-gradient-to-br from-purple-500 to-pink-500"} rounded-2xl flex items-center justify-center mx-auto mb-4 ${isDark ? "border border-gray-700" : ""}`}
              >
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Seu Objetivo</h2>
              <p className="text-white/80 text-lg">O que você quer alcançar?</p>
            </div>

            <RadioGroup
              value={formData.objetivo}
              onValueChange={(value) => updateFormData("objetivo", value)}
              className="space-y-4"
            >
              {[
                { value: "perder-peso", title: "Perder peso", desc: "Reduzir gordura corporal", emoji: "🔥" },
                { value: "ganhar-massa", title: "Ganhar massa", desc: "Aumentar músculos", emoji: "💪" },
                { value: "manter-forma", title: "Manter forma", desc: "Vida saudável", emoji: "⚖️" },
              ].map((option) => (
                <div key={option.value} className="relative">
                  <RadioGroupItem value={option.value} id={option.value} className="sr-only" />
                  <Label
                    htmlFor={option.value}
                    className={`flex items-center p-6 rounded-2xl cursor-pointer transition-all duration-300 ${
                      formData.objetivo === option.value
                        ? "bg-green-500/20 border-2 border-green-400 backdrop-blur-lg"
                        : `${isDark ? "bg-gray-800/30 border border-gray-600/30 hover:bg-gray-700/30" : "bg-white/10 border border-white/20 hover:bg-white/15"} backdrop-blur-lg`
                    }`}
                  >
                    <div className="text-3xl mr-4">{option.emoji}</div>
                    <div className="flex-1">
                      <div className="font-semibold text-white text-lg">{option.title}</div>
                      <div className="text-white/70">{option.desc}</div>
                    </div>
                    {formData.objetivo === option.value && <CheckCircle className="w-6 h-6 text-green-400 ml-4" />}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        )

      case 4:
        return (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <div
                className={`w-16 h-16 ${isDark ? "bg-gray-800/50" : "bg-gradient-to-br from-pink-500 to-red-500"} rounded-2xl flex items-center justify-center mx-auto mb-4 ${isDark ? "border border-gray-700" : ""}`}
              >
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Tipo de Plano</h2>
              <p className="text-white/80 text-lg">Escolha o que melhor se adapta a você</p>
            </div>

            <RadioGroup
              value={formData.tipoPlano}
              onValueChange={(value) => updateFormData("tipoPlano", value)}
              className="space-y-4"
            >
              {[
                {
                  value: "alimentacao",
                  title: "Apenas Alimentação",
                  desc: "Plano nutricional personalizado",
                  icon: Utensils,
                  color: "text-green-400",
                },
                {
                  value: "treino",
                  title: "Apenas Treino",
                  desc: "Exercícios personalizados",
                  icon: Dumbbell,
                  color: "text-blue-400",
                },
                {
                  value: "ambos",
                  title: "Plano Completo",
                  desc: "Alimentação + Treino (Recomendado)",
                  icon: Target,
                  color: "text-purple-400",
                  recommended: true,
                },
              ].map((option) => {
                const IconComponent = option.icon
                return (
                  <div key={option.value} className="relative">
                    <RadioGroupItem value={option.value} id={option.value} className="sr-only" />
                    <Label
                      htmlFor={option.value}
                      className={`flex items-center p-6 rounded-2xl cursor-pointer transition-all duration-300 ${
                        formData.tipoPlano === option.value
                          ? "bg-green-500/20 border-2 border-green-400 backdrop-blur-lg"
                          : `${isDark ? "bg-gray-800/30 border border-gray-600/30 hover:bg-gray-700/30" : "bg-white/10 border border-white/20 hover:bg-white/15"} backdrop-blur-lg`
                      } ${option.recommended ? "ring-2 ring-yellow-400/50" : ""}`}
                    >
                      <IconComponent className={`w-8 h-8 mr-4 ${option.color}`} />
                      <div className="flex-1">
                        <div className="flex items-center">
                          <span className="font-semibold text-white text-lg">{option.title}</span>
                          {option.recommended && (
                            <span className="ml-2 px-2 py-1 bg-yellow-400/20 text-yellow-300 text-xs rounded-full">
                              Recomendado
                            </span>
                          )}
                        </div>
                        <div className="text-white/70">{option.desc}</div>
                      </div>
                      {formData.tipoPlano === option.value && <CheckCircle className="w-6 h-6 text-green-400 ml-4" />}
                    </Label>
                  </div>
                )
              })}
            </RadioGroup>
          </div>
        )

      case 5:
        if (formData.tipoPlano === "treino" || formData.tipoPlano === "ambos") {
          return (
            <div className="space-y-8">
              <div className="text-center mb-8">
                <div
                  className={`w-16 h-16 ${isDark ? "bg-gray-800/50" : "bg-gradient-to-br from-orange-500 to-pink-500"} rounded-2xl flex items-center justify-center mx-auto mb-4 ${isDark ? "border border-gray-700" : ""}`}
                >
                  <Dumbbell className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Preferências de Treino</h2>
                <p className="text-white/80 text-lg">Vamos personalizar seus exercícios</p>
              </div>

              <div className="space-y-8">
                <div>
                  <Label className="text-white text-base sm:text-lg font-medium mb-4 block">
                    Onde você prefere treinar?
                  </Label>
                  <RadioGroup
                    value={formData.localTreino}
                    onValueChange={(value) => updateFormData("localTreino", value)}
                    className="space-y-3"
                  >
                    {[
                      { value: "casa", label: "Em casa", icon: Home },
                      { value: "academia", label: "Academia", icon: Dumbbell },
                      { value: "ar-livre", label: "Ao ar livre", icon: MapPin },
                    ].map((option) => {
                      const IconComponent = option.icon
                      return (
                        <div key={option.value} className="relative">
                          <RadioGroupItem value={option.value} id={option.value} className="sr-only" />
                          <Label
                            htmlFor={option.value}
                            className={`flex items-center p-4 rounded-xl cursor-pointer transition-all duration-300 ${
                              formData.localTreino === option.value
                                ? "bg-green-500/20 border-2 border-green-400 backdrop-blur-lg"
                                : `${isDark ? "bg-gray-800/30 border border-gray-600/30 hover:bg-gray-700/30" : "bg-white/10 border border-white/20 hover:bg-white/15"} backdrop-blur-lg`
                            }`}
                          >
                            <IconComponent className="w-5 h-5 mr-3 text-white" />
                            <span className="text-white flex-1">{option.label}</span>
                            {formData.localTreino === option.value && (
                              <CheckCircle className="w-5 h-5 text-green-400 ml-2" />
                            )}
                          </Label>
                        </div>
                      )
                    })}
                  </RadioGroup>
                </div>

                <div>
                  <Label className="text-white text-base sm:text-lg font-medium mb-4 block">
                    Quanto tempo você tem por dia?
                  </Label>
                  <RadioGroup
                    value={formData.tempoDisponivel}
                    onValueChange={(value) => updateFormData("tempoDisponivel", value)}
                    className="space-y-3"
                  >
                    {[
                      { value: "15-30min", label: "15-30 minutos" },
                      { value: "30-60min", label: "30-60 minutos" },
                      { value: "60min+", label: "Mais de 1 hora" },
                    ].map((option) => (
                      <div key={option.value} className="relative">
                        <RadioGroupItem value={option.value} id={option.value} className="sr-only" />
                        <Label
                          htmlFor={option.value}
                          className={`flex items-center p-4 rounded-xl cursor-pointer transition-all duration-300 ${
                            formData.tempoDisponivel === option.value
                              ? "bg-green-500/20 border-2 border-green-400 backdrop-blur-lg"
                              : `${isDark ? "bg-gray-800/30 border border-gray-600/30 hover:bg-gray-700/30" : "bg-white/10 border border-white/20 hover:bg-white/15"} backdrop-blur-lg`
                          }`}
                        >
                          <Clock className="w-5 h-5 mr-3 text-white" />
                          <span className="text-white flex-1">{option.label}</span>
                          {formData.tempoDisponivel === option.value && (
                            <CheckCircle className="w-5 h-5 text-green-400 ml-2" />
                          )}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>
              </div>
            </div>
          )
        } else if (formData.tipoPlano === "alimentacao") {
          return (
            <div className="space-y-8">
              <div className="text-center mb-8">
                <div
                  className={`w-16 h-16 ${isDark ? "bg-gray-800/50" : "bg-gradient-to-br from-green-500 to-teal-500"} rounded-2xl flex items-center justify-center mx-auto mb-4 ${isDark ? "border border-gray-700" : ""}`}
                >
                  <Utensils className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Preferências Alimentares</h2>
                <p className="text-white/80 text-lg">Vamos personalizar sua alimentação</p>
              </div>

              <div className="space-y-6">
                <div>
                  <Label htmlFor="alimentos" className="text-white text-base sm:text-lg font-medium mb-3 block">
                    Alimentos que você mais gosta
                  </Label>
                  <div className="relative">
                    <Textarea
                      id="alimentos"
                      placeholder="Ex: frango, arroz integral, saladas, frutas..."
                      value={formData.alimentosPreferidos}
                      onChange={(e) => updateFormData("alimentosPreferidos", e.target.value)}
                      className={`${isDark ? "bg-gray-800/30 border-gray-600/30" : "bg-white/10 border-white/20"} text-white placeholder:text-white/50 rounded-2xl backdrop-blur-lg min-h-[120px] pr-12 ${
                        formData.alimentosPreferidos ? "border-green-400 bg-green-500/10" : ""
                      }`}
                    />
                    {formData.alimentosPreferidos && (
                      <CheckCircle className="absolute right-3 top-3 w-5 h-5 text-green-400" />
                    )}
                  </div>
                </div>

                <div>
                  <Label htmlFor="restricoes" className="text-white text-base sm:text-lg font-medium mb-3 block">
                    Alguma restrição alimentar?
                  </Label>
                  <div className="relative">
                    <Textarea
                      id="restricoes"
                      placeholder="Ex: intolerância à lactose, vegetariano, diabético..."
                      value={formData.restricoes}
                      onChange={(e) => updateFormData("restricoes", e.target.value)}
                      className={`${isDark ? "bg-gray-800/30 border-gray-600/30" : "bg-white/10 border-white/20"} text-white placeholder:text-white/50 rounded-2xl backdrop-blur-lg min-h-[120px] pr-12 ${
                        formData.restricoes ? "border-green-400 bg-green-500/10" : ""
                      }`}
                    />
                    {formData.restricoes && <CheckCircle className="absolute right-3 top-3 w-5 h-5 text-green-400" />}
                  </div>
                </div>
              </div>
            </div>
          )
        }
        break

      case 6:
        if (formData.tipoPlano === "ambos") {
          return (
            <div className="space-y-8">
              <div className="text-center mb-8">
                <div
                  className={`w-16 h-16 ${isDark ? "bg-gray-800/50" : "bg-gradient-to-br from-indigo-500 to-purple-500"} rounded-2xl flex items-center justify-center mx-auto mb-4 ${isDark ? "border border-gray-700" : ""}`}
                >
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Preferências Alimentares</h2>
                <p className="text-white/80 text-lg">Para completar seu plano personalizado</p>
              </div>

              <div className="space-y-6">
                <div>
                  <Label
                    htmlFor="alimentos-completo"
                    className="text-white text-base sm:text-lg font-medium mb-3 block"
                  >
                    Alimentos que você mais gosta
                  </Label>
                  <div className="relative">
                    <Textarea
                      id="alimentos-completo"
                      placeholder="Ex: frango, arroz integral, saladas, frutas..."
                      value={formData.alimentosPreferidos}
                      onChange={(e) => updateFormData("alimentosPreferidos", e.target.value)}
                      className={`${isDark ? "bg-gray-800/30 border-gray-600/30" : "bg-white/10 border-white/20"} text-white placeholder:text-white/50 rounded-2xl backdrop-blur-lg min-h-[120px] pr-12 ${
                        formData.alimentosPreferidos ? "border-green-400 bg-green-500/10" : ""
                      }`}
                    />
                    {formData.alimentosPreferidos && (
                      <CheckCircle className="absolute right-3 top-3 w-5 h-5 text-green-400" />
                    )}
                  </div>
                </div>

                <div>
                  <Label
                    htmlFor="restricoes-completo"
                    className="text-white text-base sm:text-lg font-medium mb-3 block"
                  >
                    Alguma restrição alimentar?
                  </Label>
                  <div className="relative">
                    <Textarea
                      id="restricoes-completo"
                      placeholder="Ex: intolerância à lactose, vegetariano, diabético..."
                      value={formData.restricoes}
                      onChange={(e) => updateFormData("restricoes", e.target.value)}
                      className={`${isDark ? "bg-gray-800/30 border-gray-600/30" : "bg-white/10 border-white/20"} text-white placeholder:text-white/50 rounded-2xl backdrop-blur-lg min-h-[120px] pr-12 ${
                        formData.restricoes ? "border-green-400 bg-green-500/10" : ""
                      }`}
                    />
                    {formData.restricoes && <CheckCircle className="absolute right-3 top-3 w-5 h-5 text-green-400" />}
                  </div>
                </div>
              </div>
            </div>
          )
        }
        break
    }
  }

  if (!mounted) {
    return <div>Carregando...</div>
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br ${getStepColor()} relative overflow-hidden`}>
      {/* Background Effects */}
      <div className="absolute inset-0 bg-black/20" />
      <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between p-4 sm:p-6">
          <div className="flex items-center space-x-2">
            <div
              className={`w-10 h-10 ${isDark ? "bg-gray-800/50 border border-gray-700" : "bg-white/20"} backdrop-blur-lg rounded-xl flex items-center justify-center border-white/30`}
            >
              <Heart className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white">Wellvio</span>
          </div>

          {/* Adicionar ícone de casinha */}
          <Button
            variant="ghost"
            onClick={goToMainMenu}
            className={`text-white/80 hover:text-white ${isDark ? "hover:bg-gray-800/30" : "hover:bg-white/10"} rounded-xl`}
          >
            <Home className="w-5 h-5" />
          </Button>
        </header>

        {/* Progress Bar */}
        <div className="px-4 sm:px-6 mb-6 sm:mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-white/80 text-sm">
              Etapa {currentStep} de {totalSteps}
            </span>
            <span className="text-white/80 text-sm">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className={`h-2 ${isDark ? "bg-gray-800/30" : "bg-white/20"}`} />
        </div>

        {/* Content */}
        <div className="flex-1 px-4 sm:px-6">{renderStep()}</div>

        {/* Navigation */}
        <div className="p-4 sm:p-6">
          <div className="flex items-center justify-between space-x-4">
            {currentStep === 1 ? (
              <Button
                variant="ghost"
                onClick={goToMainMenu}
                className={`text-white/80 hover:text-white ${isDark ? "hover:bg-gray-800/30" : "hover:bg-white/10"} rounded-2xl`}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Menu Principal
              </Button>
            ) : (
              <Button
                variant="ghost"
                onClick={prevStep}
                className={`text-white/80 hover:text-white ${isDark ? "hover:bg-gray-800/30" : "hover:bg-white/10"} rounded-2xl`}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar
              </Button>
            )}

            {currentStep === totalSteps ? (
              <Button
                onClick={handleSubmit}
                size="lg"
                className="flex-1 bg-white text-gray-900 hover:bg-white/90 font-semibold py-4 text-lg rounded-2xl shadow-xl"
                disabled={!validateStep(currentStep)} // Disable if not valid
              >
                <Target className="w-5 h-5 mr-2" />
                Gerar
              </Button>
            ) : (
              <Button
                onClick={nextStep}
                size="lg"
                className={`flex-1 ${isDark ? "bg-gray-800/30 border-gray-600/30 hover:bg-gray-700/30" : "bg-white/20 border-white/30 hover:bg-white/30"} backdrop-blur-lg text-white font-semibold py-3 sm:py-4 text-base sm:text-lg rounded-2xl border`}
                disabled={!validateStep(currentStep)} // Disable if not valid
              >
                Próximo
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            )}
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-6">
            {Array.from({ length: totalSteps }, (_, index) => (
              <button
                key={index}
                onClick={() => setCurrentStep(index + 1)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index + 1 === currentStep ? "bg-white w-8" : "bg-white/40 w-2"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        onSuccess={handlePaymentSuccess}
        onCancel={handlePaymentCancel}
      />
    </div>
  )
}

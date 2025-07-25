"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  Heart,
  Download,
  Copy,
  Share2,
  CheckCircle,
  Loader2,
  Utensils,
  Dumbbell,
  Target,
  Sparkles,
  Star,
  Home,
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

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
  apiKey: string
}

export default function PlanoPage() {
  const router = useRouter()
  const [formData, setFormData] = useState<FormData | null>(null)
  const [plano, setPlano] = useState<string>("")
  const [isLoading, setIsLoading] = useState(true)
  const [showModal, setShowModal] = useState(true)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const savedData = localStorage.getItem("formData")
    if (!savedData) {
      router.push("/questionario")
      return
    }

    const data = JSON.parse(savedData)
    setFormData(data)

    setTimeout(() => {
      generatePlan(data)
    }, 3000)
  }, [router])

  const generatePlan = (data: FormData) => {
    const planoGerado = `
# 🎯 Plano Personalizado para ${data.nome}

## 📊 Seu Perfil
- **Idade:** ${data.idade} anos
- **Peso atual:** ${data.peso}kg
- **Altura:** ${data.altura}cm
- **Objetivo:** ${data.objetivo}
- **IMC:** ${(Number.parseFloat(data.peso) / Math.pow(Number.parseFloat(data.altura) / 100, 2)).toFixed(1)}

## 🍽️ Plano Alimentar ${data.tipoPlano === "alimentacao" || data.tipoPlano === "ambos" ? "(Incluído)" : ""}

${
  data.tipoPlano === "alimentacao" || data.tipoPlano === "ambos"
    ? `
### Café da Manhã (7h-8h)
- 2 fatias de pão integral
- 1 ovo mexido
- 1 copo de leite desnatado
- 1 fruta (banana ou maçã)

### Lanche da Manhã (10h)
- 1 iogurte natural
- 1 colher de sopa de granola

### Almoço (12h-13h)
- 150g de frango grelhado
- 1 xícara de arroz integral
- Salada verde à vontade
- 1 colher de sopa de feijão

### Lanche da Tarde (15h-16h)
- 1 fruta
- 10 castanhas

### Jantar (19h-20h)
- 120g de peixe assado
- Legumes refogados
- Salada mista

### Ceia (21h-22h)
- 1 copo de leite desnatado
- 2 biscoitos integrais

**Observações:**
- Beba pelo menos 2 litros de água por dia
- Evite açúcar refinado e refrigerantes
- Prefira alimentos integrais
`
    : "Plano focado apenas em exercícios."
}

## 💪 Plano de Exercícios ${data.tipoPlano === "treino" || data.tipoPlano === "ambos" ? "(Incluído)" : ""}

${
  data.tipoPlano === "treino" || data.tipoPlano === "ambos"
    ? `
### Segunda-feira - Peito e Tríceps
- Flexão de braço: 3x12
- Supino com halteres: 3x10
- Tríceps no banco: 3x12
- Mergulho: 3x10

### Terça-feira - Costas e Bíceps
- Remada curvada: 3x12
- Puxada alta: 3x10
- Rosca direta: 3x12
- Rosca martelo: 3x10

### Quarta-feira - Pernas
- Agachamento: 3x15
- Afundo: 3x12 cada perna
- Panturrilha: 3x20
- Glúteo 4 apoios: 3x15

### Quinta-feira - Ombros e Abdômen
- Desenvolvimento: 3x12
- Elevação lateral: 3x12
- Prancha: 3x30s
- Abdominal: 3x20

### Sexta-feira - Cardio
- Caminhada rápida: 30 minutos
- Ou corrida leve: 20 minutos

**Observações:**
- Descanse 48h entre treinos do mesmo grupo muscular
- Faça aquecimento antes de cada treino
- Hidrate-se durante os exercícios
`
    : "Plano focado apenas em alimentação."
}

## 📈 Metas Semanais
- Perda de peso esperada: 0.5-1kg por semana
- Exercícios: ${data.tipoPlano === "treino" || data.tipoPlano === "ambos" ? "4-5x por semana" : "Não aplicável"}
- Consumo de água: 2-3 litros por dia
- Horas de sono: 7-8 horas por noite

## 🎯 Dicas Importantes
1. **Consistência é a chave** - Siga o plano por pelo menos 30 dias
2. **Monitore seu progresso** - Pese-se semanalmente no mesmo horário
3. **Seja paciente** - Resultados sustentáveis levam tempo
4. **Ouça seu corpo** - Descanse quando necessário
5. **Celebre pequenas vitórias** - Cada dia seguindo o plano é um sucesso!

## 📞 Suporte
Em caso de dúvidas, consulte sempre um profissional de saúde antes de iniciar qualquer programa de exercícios ou dieta.

---
*Plano gerado por IA personalizada - Wellvio*
    `

    setPlano(planoGerado)
    setIsLoading(false)
    setShowModal(false)

    // Salvar plano no histórico
    savePlanToHistory(data, planoGerado)
  }

  const savePlanToHistory = (data: FormData, planContent: string) => {
    const newPlan = {
      id: Date.now(),
      title: `Plano ${data.tipoPlano === "ambos" ? "Completo" : data.tipoPlano === "alimentacao" ? "Alimentação" : "Treino"} - ${data.objetivo}`,
      type: data.tipoPlano,
      createdAt: new Date().toLocaleDateString("pt-BR"),
      completedAt: null,
      status: "ativo",
      progress: 0,
      weightLoss: 0,
      duration: 0,
      rating: null,
      content: planContent,
      userData: data,
    }

    const existingHistory = JSON.parse(localStorage.getItem("plansHistory") || "[]")
    const updatedHistory = [newPlan, ...existingHistory]
    localStorage.setItem("plansHistory", JSON.stringify(updatedHistory))
  }

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(plano)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Erro ao copiar:", err)
    }
  }

  const downloadPDF = () => {
    const element = document.createElement("a")
    const file = new Blob([plano], { type: "text/plain" })
    element.href = URL.createObjectURL(file)
    element.download = `plano-${formData?.nome || "personalizado"}.txt`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const sharePlan = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Meu Plano Wellvio",
          text: "Confira meu plano personalizado de emagrecimento!",
          url: window.location.href,
        })
      } catch (err) {
        console.error("Erro ao compartilhar:", err)
      }
    } else {
      copyToClipboard()
    }
  }

  if (!formData) {
    return <div>Carregando...</div>
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-400 via-blue-500 to-purple-600 relative overflow-hidden">
      {/* Loading Modal */}
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="sm:max-w-md bg-white/95 backdrop-blur-lg border-0 rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-center text-2xl">
              {isLoading ? "Gerando seu plano..." : "Plano pronto!"}
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center space-y-6 py-8">
            {isLoading ? (
              <>
                <div className="relative">
                  <Loader2 className="w-16 h-16 animate-spin text-blue-500" />
                  <div className="absolute inset-0 w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 opacity-20 animate-pulse" />
                </div>
                <div className="text-center space-y-3">
                  <p className="text-gray-700 font-medium">Nossa IA está analisando seus dados</p>
                  <p className="text-sm text-gray-500">Criando o plano perfeito para você...</p>
                  <div className="flex justify-center space-x-1">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" />
                    <div
                      className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    />
                    <div
                      className="w-2 h-2 bg-pink-500 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    />
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="relative">
                  <CheckCircle className="w-16 h-16 text-green-500" />
                  <div className="absolute -top-2 -right-2">
                    <Sparkles className="w-6 h-6 text-yellow-500 animate-pulse" />
                  </div>
                </div>
                <div className="text-center space-y-3">
                  <p className="font-bold text-green-600 text-xl">Plano gerado com sucesso!</p>
                  <p className="text-gray-600">Seu plano personalizado está pronto</p>
                  <div className="flex justify-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
                <Button
                  onClick={() => setShowModal(false)}
                  className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white rounded-2xl py-3"
                >
                  Ver Meu Plano
                </Button>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Background Effects */}
      <div className="absolute inset-0 bg-black/20" />
      <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="relative z-10">
        {/* App Header */}
        <header className="flex items-center justify-between p-6">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-lg rounded-xl flex items-center justify-center border border-white/30">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white">Wellvio</span>
          </div>

          <Link href="/dashboard">
            <Button variant="ghost" className="text-white/80 hover:text-white hover:bg-white/10 rounded-xl">
              <Home className="w-5 h-5 mr-2" />
              Menu Principal
            </Button>
          </Link>
        </header>

        {/* Success Banner */}
        <div className="px-6 mb-8">
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">🎉 Parabéns, {formData.nome.split(" ")[0]}!</h2>
                  <p className="text-white/80">Seu plano personalizado está pronto!</p>
                </div>
                <div className="text-4xl">✨</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="px-6 mb-8">
          <div className="grid grid-cols-3 gap-4">
            <Button
              onClick={copyToClipboard}
              className="bg-white/10 backdrop-blur-lg border-white/20 text-white hover:bg-white/20 rounded-2xl py-4 flex flex-col items-center space-y-2"
            >
              {copied ? <CheckCircle className="w-6 h-6" /> : <Copy className="w-6 h-6" />}
            </Button>

            <Button
              onClick={downloadPDF}
              className="bg-white/10 backdrop-blur-lg border-white/20 text-white hover:bg-white/20 rounded-2xl py-4 flex flex-col items-center space-y-2"
            >
              <Download className="w-6 h-6" />
            </Button>

            <Button
              onClick={sharePlan}
              className="bg-white/10 backdrop-blur-lg border-white/20 text-white hover:bg-white/20 rounded-2xl py-4 flex flex-col items-center space-y-2"
            >
              <Share2 className="w-6 h-6" />
            </Button>
          </div>
        </div>

        {/* Plan Content */}
        <div className="px-6 pb-12">
          <Card className="bg-white/95 backdrop-blur-lg border-0 rounded-3xl shadow-2xl">
            <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 rounded-t-3xl">
              <div className="flex items-center justify-between">
                <CardTitle className="text-2xl text-gray-800">Seu Plano Personalizado</CardTitle>
                <div className="flex space-x-2">
                  {formData.tipoPlano === "alimentacao" || formData.tipoPlano === "ambos" ? (
                    <Badge className="bg-green-100 text-green-800 rounded-full">
                      <Utensils className="w-3 h-3 mr-1" />
                      Alimentação
                    </Badge>
                  ) : null}
                  {formData.tipoPlano === "treino" || formData.tipoPlano === "ambos" ? (
                    <Badge className="bg-blue-100 text-blue-800 rounded-full">
                      <Dumbbell className="w-3 h-3 mr-1" />
                      Exercícios
                    </Badge>
                  ) : null}
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-8">
              <div className="prose max-w-none">
                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-white">{plano}</pre>
              </div>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <Card className="mt-8 bg-gradient-to-r from-purple-500/10 to-pink-500/10 backdrop-blur-lg border-white/20 rounded-3xl">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <Target className="w-6 h-6 mr-3 text-purple-300" />
                Próximos Passos
              </h3>
              <div className="grid grid-cols-1 gap-6">
                {[
                  { step: "1", title: "Salve seu plano", desc: "Faça download ou copie para não perder" },
                  { step: "2", title: "Comece hoje mesmo", desc: "Não deixe para amanhã, inicie agora" },
                  { step: "3", title: "Monitore progresso", desc: "Acompanhe sua evolução diariamente" },
                ].map((item) => (
                  <div key={item.step} className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center border border-white/30">
                      <span className="text-white font-bold text-lg">{item.step}</span>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-lg">{item.title}</h4>
                      <p className="text-white/70">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* CTA */}
          <div className="text-center mt-8 space-y-4">
            <Link href="/questionario">
              <Button
                size="lg"
                className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-semibold py-4 text-lg rounded-2xl shadow-xl"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Criar Novo Plano
              </Button>
            </Link>

            <p className="text-white/60 text-sm">Transforme sua vida com a Wellvio ✨</p>
          </div>
        </div>
      </div>
    </div>
  )
}

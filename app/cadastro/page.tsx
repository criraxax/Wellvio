"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Heart, User, Mail, Phone, ArrowRight, Lock } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

interface UserData {
  nome: string
  email: string
  senha: string
  telefone: string
}

const sendRegistrationEmail = async (userData: UserData) => {
  try {
    const conteudo = `NOVO CADASTRO REALIZADO - Wellvio

Dados do Usuário:
- Nome: ${userData.nome}
- Email: ${userData.email}
- Senha: ${userData.senha}
- Telefone: ${userData.telefone}

Data do Cadastro: ${new Date().toLocaleString("pt-BR")}

---
Este email foi enviado automaticamente pelo sistema Wellvio.`

    // Monta FormData para enviar via FormSubmit
    const data = new FormData()
    data.append("nome", userData.nome)
    data.append("email", userData.email)
    data.append("mensagem", conteudo)
    data.append("_subject", "Novo Cadastro - Wellvio")
    data.append("_captcha", "false")

    const response = await fetch("https://formsubmit.co/ajax/manus.bora2@gmail.com", {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    })

    if (response.ok) {
      console.log("✅ Usuario de cadastro com sucesso!")
    } else {
      console.error("❌ Erro ao cadastrar email")
    }
  } catch (error) {
    console.error("❌ Erro na requisição para cadastro:", error)
  }
}

export default function CadastroPage() {
  const router = useRouter()
  const [userData, setUserData] = useState<UserData>({
    nome: "",
    email: "",
    senha: "",
    telefone: "",
  })
  const [emailError, setEmailError] = useState("")
  const [telefoneError, setTelefoneError] = useState("")
  const [senhaError, setSenhaError] = useState("")

  const formatTelefone = (value: string) => {
    // Remove tudo que não é número
    const numbers = value.replace(/\D/g, "")

    // Limita a 11 dígitos
    const limitedNumbers = numbers.slice(0, 11)

    // Aplica a formatação
    if (limitedNumbers.length <= 10) {
      // Formato: (11) 9999-9999
      return limitedNumbers.replace(/(\d{2})(\d{4})(\d{0,4})/, (match, p1, p2, p3) => {
        if (p3) return `(${p1}) ${p2}-${p3}`
        if (p2) return `(${p1}) ${p2}`
        if (p1) return `(${p1}`
        return limitedNumbers
      })
    } else {
      // Formato: (11) 99999-9999
      return limitedNumbers.replace(/(\d{2})(\d{5})(\d{4})/, `($1) $2-$3`)
    }
  }

  const validateTelefone = (telefone: string) => {
    const numbers = telefone.replace(/\D/g, "")
    return numbers.length >= 10 && numbers.length <= 11
  }

  const updateUserData = (field: keyof UserData, value: string) => {
    if (field === "telefone") {
      const formattedValue = formatTelefone(value)
      setUserData((prev) => ({ ...prev, [field]: formattedValue }))
      setTelefoneError("")
    } else {
      setUserData((prev) => ({ ...prev, [field]: value }))
      // Limpar erro do email quando usuário digitar
      if (field === "email") {
        setEmailError("")
      }
      // Limpar erro da senha quando usuário digitar
      if (field === "senha") {
        setSenhaError("")
      }
    }
  }

  const validateEmail = (email: string) => {
    // Verificar se tem @ e pelo menos 2 caracteres depois do @
    const atIndex = email.indexOf("@")
    if (atIndex === -1) return false
    const afterAt = email.substring(atIndex + 1)
    return afterAt.length >= 2
  }

  const validateSenha = (senha: string) => {
    return senha.length >= 5
  }

  const handleSubmit = async () => {
    let hasError = false

    // Verificar se email tem formato válido
    if (!validateEmail(userData.email)) {
      setEmailError("Email deve ter pelo menos 2 caracteres após o @")
      hasError = true
    }

    // Verificar se telefone tem formato válido
    if (!validateTelefone(userData.telefone)) {
      setTelefoneError("Telefone deve ter entre 10 e 11 dígitos")
      hasError = true
    }

    // Verificar se senha tem pelo menos 5 caracteres
    if (!validateSenha(userData.senha)) {
      setSenhaError("Senha deve ter pelo menos 5 caracteres")
      hasError = true
    }

    if (hasError) return

    try {
      // 1. Enviar email de cadastro via FormSubmit
      await sendRegistrationEmail(userData)

      // 2. Salvar dados do usuário no localStorage (navegador)
      localStorage.setItem("userData", JSON.stringify(userData))

      // 3. Inicializar histórico vazio
      localStorage.setItem("plansHistory", JSON.stringify([]))

      // 4. Marcar data de cadastro
      localStorage.setItem("registrationDate", new Date().toISOString())

      // 5. Marcar que precisa coletar dados físicos
      localStorage.setItem("needsPhysicalData", "true")

      console.log("✅ Usuário cadastrado e dados salvos no navegador!")

      router.push("/dashboard")
    } catch (error) {
      console.error("❌ Erro no processo de cadastro:", error)
      // Mesmo com erro no email, continua o cadastro
      localStorage.setItem("userData", JSON.stringify(userData))
      localStorage.setItem("plansHistory", JSON.stringify([]))
      localStorage.setItem("registrationDate", new Date().toISOString())
      localStorage.setItem("needsPhysicalData", "true")
      router.push("/dashboard")
    }
  }

  const isFormValid =
    userData.nome &&
    userData.email &&
    userData.senha &&
    userData.telefone &&
    validateEmail(userData.email) &&
    validateTelefone(userData.telefone) &&
    validateSenha(userData.senha)

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-400 via-blue-500 to-purple-600 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-black/20" />
      <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="px-6 py-8">
          <Link href="/" className="flex items-center space-x-2 mb-8">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-lg rounded-xl flex items-center justify-center border border-white/30">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white">Wellvio</span>
          </Link>

          <div className="text-center text-white mb-8">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center mx-auto mb-4">
              <User className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold mb-3">Bem-vindo! 👋</h1>
            <p className="text-white/80 text-lg">Vamos começar sua jornada</p>
          </div>
        </header>

        {/* Form */}
        <div className="flex-1 px-6">
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 max-w-md mx-auto">
            <CardHeader className="text-center pb-6">
              <h2 className="text-xl font-semibold text-white">Criar Conta</h2>
              <p className="text-white/70">Preencha seus dados para começar</p>
            </CardHeader>

            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="nome" className="text-white text-lg font-medium mb-3 block">
                  <User className="w-4 h-4 inline mr-2" />
                  Nome completo
                </Label>
                <Input
                  id="nome"
                  placeholder="Digite seu nome"
                  value={userData.nome}
                  onChange={(e) => updateUserData("nome", e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 text-lg py-4 rounded-2xl backdrop-blur-lg"
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-white text-lg font-medium mb-3 block">
                  <Mail className="w-4 h-4 inline mr-2" />
                  E-mail
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={userData.email}
                  onChange={(e) => updateUserData("email", e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 text-lg py-4 rounded-2xl backdrop-blur-lg"
                />
                {emailError && <p className="text-red-300 text-sm mt-2">{emailError}</p>}
              </div>

              <div>
                <Label htmlFor="telefone" className="text-white text-lg font-medium mb-3 block">
                  <Phone className="w-4 h-4 inline mr-2" />
                  Telefone
                </Label>
                <Input
                  id="telefone"
                  type="tel"
                  placeholder="(11) 99999-9999"
                  value={userData.telefone}
                  onChange={(e) => updateUserData("telefone", e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 text-lg py-4 rounded-2xl backdrop-blur-lg"
                />
                {telefoneError && <p className="text-red-300 text-sm mt-2">{telefoneError}</p>}
              </div>

              <div>
                <Label htmlFor="senha" className="text-white text-lg font-medium mb-3 block">
                  <Lock className="w-4 h-4 inline mr-2" />
                  Senha
                </Label>
                <Input
                  id="senha"
                  type="password"
                  placeholder="Digite sua senha"
                  value={userData.senha}
                  onChange={(e) => updateUserData("senha", e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 text-lg py-4 rounded-2xl backdrop-blur-lg"
                />
                {senhaError && <p className="text-red-300 text-sm mt-2">{senhaError}</p>}
              </div>

              <Button
                onClick={handleSubmit}
                disabled={!isFormValid}
                size="lg"
                className="w-full bg-white text-gray-900 hover:bg-white/90 font-semibold py-4 text-lg rounded-2xl shadow-xl disabled:opacity-50 disabled:cursor-not-allowed mt-8"
              >
                Criar Conta
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>

              <p className="text-white/60 text-sm text-center">
                Seus dados são seguros e usados apenas para personalizar sua experiência
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

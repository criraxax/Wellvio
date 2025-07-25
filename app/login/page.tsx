"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Heart, User, Mail, Lock, ArrowRight, AlertCircle } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

interface LoginData {
  email: string
  senha: string
}

export default function LoginPage() {
  const router = useRouter()
  const [loginData, setLoginData] = useState<LoginData>({
    email: "",
    senha: "",
  })
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [senhaError, setSenhaError] = useState("")

  const updateLoginData = (field: keyof LoginData, value: string) => {
    setLoginData((prev) => ({ ...prev, [field]: value }))
    // Limpar erro quando usuário digitar
    if (error) {
      setError("")
    }
    if (field === "senha") {
      setSenhaError("")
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

  const handleLogin = async () => {
    setIsLoading(true)
    setError("")

    // Validar campos
    if (!loginData.email || !loginData.senha) {
      setError("Por favor, preencha todos os campos")
      setIsLoading(false)
      return
    }

    if (!validateEmail(loginData.email)) {
      setError("Email deve ter pelo menos 2 caracteres após o @")
      setIsLoading(false)
      return
    }

    if (!validateSenha(loginData.senha)) {
      setError("Senha deve ter pelo menos 5 caracteres")
      setIsLoading(false)
      return
    }

    try {
      // Verificar se existe dados salvos no navegador
      const savedUserData = localStorage.getItem("userData")

      if (!savedUserData) {
        setError("Usuário não encontrado. Faça seu cadastro primeiro.")
        setIsLoading(false)
        return
      }

      const userData = JSON.parse(savedUserData)

      // Verificar se email e senha coincidem
      if (userData.email !== loginData.email || userData.senha !== loginData.senha) {
        setError("Email ou senha incorretos")
        setIsLoading(false)
        return
      }

      // Login bem-sucedido
      console.log("✅ Login realizado com sucesso!")

      // Simular delay de autenticação
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Redirecionar para dashboard
      router.push("/dashboard")
    } catch (error) {
      console.error("❌ Erro no processo de login:", error)
      setError("Erro interno. Tente novamente.")
    } finally {
      setIsLoading(false)
    }
  }

  const isFormValid =
    loginData.email && loginData.senha && validateEmail(loginData.email) && validateSenha(loginData.senha)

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
            <h1 className="text-3xl font-bold mb-3">Bem-vindo de volta! 👋</h1>
            <p className="text-white/80 text-lg">Entre na sua conta para continuar</p>
          </div>
        </header>

        {/* Form */}
        <div className="flex-1 px-6">
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 max-w-md mx-auto">
            <CardHeader className="text-center pb-6">
              <h2 className="text-xl font-semibold text-white">Fazer Login</h2>
              <p className="text-white/70">Acesse sua conta existente</p>
            </CardHeader>

            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="email" className="text-white text-lg font-medium mb-3 block">
                  <Mail className="w-4 h-4 inline mr-2" />
                  E-mail
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={loginData.email}
                  onChange={(e) => updateLoginData("email", e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 text-lg py-4 rounded-2xl backdrop-blur-lg"
                />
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
                  value={loginData.senha}
                  onChange={(e) => updateLoginData("senha", e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 text-lg py-4 rounded-2xl backdrop-blur-lg"
                />
                {senhaError && (
                  <div className="flex items-center space-x-2 text-red-300 bg-red-500/10 border border-red-400/20 rounded-2xl p-4">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <p className="text-sm">{senhaError}</p>
                  </div>
                )}
              </div>

              {error && (
                <div className="flex items-center space-x-2 text-red-300 bg-red-500/10 border border-red-400/20 rounded-2xl p-4">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <p className="text-sm">{error}</p>
                </div>
              )}

              <Button
                onClick={handleLogin}
                disabled={!isFormValid || isLoading}
                size="lg"
                className="w-full bg-white text-gray-900 hover:bg-white/90 font-semibold py-4 text-lg rounded-2xl shadow-xl disabled:opacity-50 disabled:cursor-not-allowed mt-8"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-gray-900/20 border-t-gray-900 rounded-full animate-spin mr-2" />
                    Entrando...
                  </>
                ) : (
                  <>
                    Entrar
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </>
                )}
              </Button>

              <div className="text-center">
                <p className="text-white/60 text-sm">
                  Não tem uma conta?{" "}
                  <Link href="/cadastro" className="text-white font-medium hover:underline">
                    Cadastre-se aqui
                  </Link>
                </p>
              </div>

              <p className="text-white/60 text-sm text-center">Seus dados são seguros e criptografados</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

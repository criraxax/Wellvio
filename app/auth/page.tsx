"use client"
import { Card, CardContent } from "@/components/ui/card"
import { LogIn, UserPlus } from "lucide-react"
import Link from "next/link"

export default function AuthPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-400 via-blue-500 to-purple-600 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 relative overflow-hidden transition-colors duration-500">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-black/20 dark:bg-black/40" />
      <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 dark:bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 dark:bg-white/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="relative z-10 flex items-center justify-center min-h-screen p-6">
        <div className="w-full max-w-md space-y-6">
          {/* Logo/Title */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-white mb-2">Wellvio</h1>
            <p className="text-white/70">Sua jornada de bem-estar começa aqui</p>
          </div>

          {/* Auth Options */}
          <div className="space-y-4">
            {/* Login Card */}
            <Link href="/login">
              <Card className="bg-white/10 dark:bg-white/5 backdrop-blur-lg border-white/20 dark:border-white/10 transition-all duration-300 hover:bg-white/15 hover:scale-105 cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center justify-center space-x-4">
                    <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center">
                      <LogIn className="w-6 h-6 text-blue-400" />
                    </div>
                    <div className="text-center">
                      <h2 className="text-xl font-bold text-white">Fazer Login</h2>
                      <p className="text-white/70 text-sm">Já tenho uma conta</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            {/* Register Card */}
            <Link href="/cadastro">
              <Card className="bg-white/10 dark:bg-white/5 backdrop-blur-lg border-white/20 dark:border-white/10 transition-all duration-300 hover:bg-white/15 hover:scale-105 cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center justify-center space-x-4">
                    <div className="w-12 h-12 bg-green-500/20 rounded-2xl flex items-center justify-center">
                      <UserPlus className="w-6 h-6 text-green-400" />
                    </div>
                    <div className="text-center">
                      <h2 className="text-xl font-bold text-white">Fazer Cadastro</h2>
                      <p className="text-white/70 text-sm">Criar nova conta</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>

          {/* Footer */}
          <div className="text-center mt-8">
            <p className="text-white/50 text-sm">Transforme sua vida com hábitos saudáveis</p>
          </div>
        </div>
      </div>
    </div>
  )
}

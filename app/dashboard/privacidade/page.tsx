"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Shield, Eye, Lock, Database, UserCheck, AlertTriangle } from "lucide-react"
import Link from "next/link"

export default function PrivacidadePage() {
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
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Privacidade</h1>
              <p className="text-white/80">Como protegemos seus dados</p>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="px-6 pb-8 space-y-6">
          {/* Resumo */}
          <Card className="bg-white/10 dark:bg-white/5 backdrop-blur-lg border-white/20 dark:border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <UserCheck className="w-5 h-5 mr-2 text-green-400" />
                Seu Controle, Sua Privacidade
              </CardTitle>
            </CardHeader>
            <CardContent className="text-white/80 space-y-3">
              <p>
                Na Wellvio, sua privacidade é nossa prioridade. Todos os seus dados são armazenados localmente no
                seu dispositivo e você tem controle total sobre eles.
              </p>
              <div className="bg-green-500/10 border border-green-400/30 rounded-xl p-4">
                <div className="flex items-center text-green-300 font-medium mb-2">
                  <Shield className="w-4 h-4 mr-2" />
                  100% Local e Seguro
                </div>
                <p className="text-green-200/80 text-sm">
                  Seus dados pessoais ficam apenas no seu navegador. Nós não temos acesso a eles.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Dados Coletados */}
          <Card className="bg-white/10 dark:bg-white/5 backdrop-blur-lg border-white/20 dark:border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Database className="w-5 h-5 mr-2 text-blue-400" />
                Quais Dados Coletamos
              </CardTitle>
            </CardHeader>
            <CardContent className="text-white/80 space-y-4">
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
                  <div>
                    <h4 className="text-white font-medium">Informações Pessoais</h4>
                    <p className="text-sm">Nome, email, idade, peso, altura - para personalizar seus planos</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full mt-2"></div>
                  <div>
                    <h4 className="text-white font-medium">Preferências</h4>
                    <p className="text-sm">Objetivos, tipo de treino, restrições alimentares</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mt-2"></div>
                  <div>
                    <h4 className="text-white font-medium">Histórico de Planos</h4>
                    <p className="text-sm">Planos criados, progresso e avaliações</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Como Usamos */}
          <Card className="bg-white/10 dark:bg-white/5 backdrop-blur-lg border-white/20 dark:border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Eye className="w-5 h-5 mr-2 text-purple-400" />
                Como Usamos Seus Dados
              </CardTitle>
            </CardHeader>
            <CardContent className="text-white/80 space-y-4">
              <div className="grid grid-cols-1 gap-4">
                <div className="bg-white/5 rounded-xl p-4">
                  <h4 className="text-white font-medium mb-2">✨ Personalização</h4>
                  <p className="text-sm">Criamos planos únicos baseados no seu perfil e objetivos</p>
                </div>
                <div className="bg-white/5 rounded-xl p-4">
                  <h4 className="text-white font-medium mb-2">📊 Acompanhamento</h4>
                  <p className="text-sm">Monitoramos seu progresso para ajustar recomendações</p>
                </div>
                <div className="bg-white/5 rounded-xl p-4">
                  <h4 className="text-white font-medium mb-2">🔔 Notificações</h4>
                  <p className="text-sm">Enviamos lembretes personalizados (apenas se autorizado)</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Segurança */}
          <Card className="bg-white/10 dark:bg-white/5 backdrop-blur-lg border-white/20 dark:border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Lock className="w-5 h-5 mr-2 text-yellow-400" />
                Como Protegemos Seus Dados
              </CardTitle>
            </CardHeader>
            <CardContent className="text-white/80 space-y-4">
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center">
                    <span className="text-green-400 text-sm">✓</span>
                  </div>
                  <div>
                    <h4 className="text-white font-medium">Armazenamento Local</h4>
                    <p className="text-sm">Dados ficam apenas no seu navegador</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center">
                    <span className="text-green-400 text-sm">✓</span>
                  </div>
                  <div>
                    <h4 className="text-white font-medium">Sem Servidores Externos</h4>
                    <p className="text-sm">Não enviamos dados para terceiros</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center">
                    <span className="text-green-400 text-sm">✓</span>
                  </div>
                  <div>
                    <h4 className="text-white font-medium">Controle Total</h4>
                    <p className="text-sm">Você pode apagar tudo a qualquer momento</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Seus Direitos */}
          <Card className="bg-white/10 dark:bg-white/5 backdrop-blur-lg border-white/20 dark:border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <AlertTriangle className="w-5 h-5 mr-2 text-orange-400" />
                Seus Direitos
              </CardTitle>
            </CardHeader>
            <CardContent className="text-white/80 space-y-4">
              <div className="space-y-3">
                <div>
                  <h4 className="text-white font-medium">🗑️ Direito ao Esquecimento</h4>
                  <p className="text-sm">Pode apagar todos os seus dados a qualquer momento</p>
                </div>
                <div>
                  <h4 className="text-white font-medium">📱 Portabilidade</h4>
                  <p className="text-sm">Pode exportar seus dados em formato TXT</p>
                </div>
                <div>
                  <h4 className="text-white font-medium">⚙️ Controle</h4>
                  <p className="text-sm">Pode desativar notificações e funcionalidades</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contato */}
          <Card className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-lg border-white/20 dark:border-white/10">
            <CardContent className="p-6 text-center">
              <h3 className="text-white font-bold text-lg mb-3">Dúvidas sobre Privacidade?</h3>
              <p className="text-white/80 mb-4">
                Entre em contato conosco se tiver alguma dúvida sobre como tratamos seus dados.
              </p>
              <Link href="/dashboard/suporte">
                <Button className="bg-white/20 text-white hover:bg-white/30 rounded-xl">Falar Conosco</Button>
              </Link>
            </CardContent>
          </Card>

          {/* Última Atualização */}
          <div className="text-center text-white/60 text-sm">
            <p>Política de Privacidade atualizada em: {new Date().toLocaleDateString("pt-BR")}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, HelpCircle, Instagram, Mail, MessageCircle, Phone, ExternalLink } from "lucide-react"
import Link from "next/link"

export default function SuportePage() {
  const handleEmailContact = () => {
    window.open("mailto:manus.bora2@gmail.com?subject=Suporte Wellvio&body=Olá, preciso de ajuda com:", "_blank")
  }

  const handleInstagramContact = () => {
    window.open("https://instagram.com/Wellvio", "_blank")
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
              <HelpCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Ajuda e Suporte</h1>
              <p className="text-white/80">Estamos aqui para ajudar</p>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="px-6 pb-8 space-y-6">
          {/* Contato Rápido */}
          <Card className="bg-white/10 dark:bg-white/5 backdrop-blur-lg border-white/20 dark:border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <MessageCircle className="w-5 h-5 mr-2 text-green-400" />
                Fale Conosco
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-white/80">
                Precisa de ajuda? Entre em contato conosco através dos canais abaixo. Respondemos rapidamente!
              </p>

              <div className="grid grid-cols-1 gap-4">
                <Button
                  onClick={handleEmailContact}
                  className="w-full bg-blue-500/20 hover:bg-blue-500/30 text-white border border-blue-400/30 rounded-xl py-4 h-auto"
                >
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-center space-x-3">
                      <Mail className="w-6 h-6 text-blue-400" />
                      <div className="text-left">
                        <div className="font-medium">Email</div>
                        <div className="text-sm text-white/70">manus.bora2@gmail.com</div>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-white/60" />
                  </div>
                </Button>

                <Button
                  onClick={handleInstagramContact}
                  className="w-full bg-pink-500/20 hover:bg-pink-500/30 text-white border border-pink-400/30 rounded-xl py-4 h-auto"
                >
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-center space-x-3">
                      <Instagram className="w-6 h-6 text-pink-400" />
                      <div className="text-left">
                        <div className="font-medium">Instagram</div>
                        <div className="text-sm text-white/70">@Wellvio</div>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-white/60" />
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* FAQ */}
          <Card className="bg-white/10 dark:bg-white/5 backdrop-blur-lg border-white/20 dark:border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <HelpCircle className="w-5 h-5 mr-2 text-purple-400" />
                Perguntas Frequentes
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="bg-white/5 rounded-xl p-4">
                  <h4 className="text-white font-medium mb-2">❓ Como funciona a IA?</h4>
                  <p className="text-white/80 text-sm">
                    Nossa IA analisa suas informações pessoais, objetivos e preferências para criar planos únicos e
                    personalizados.
                  </p>
                </div>

                <div className="bg-white/5 rounded-xl p-4">
                  <h4 className="text-white font-medium mb-2">💳 Por que cobrar R$ 1,00?</h4>
                  <p className="text-white/80 text-sm">
                    Para evitar spam e garantir qualidade do serviço. É um pagamento único que libera acesso vitalício.
                  </p>
                </div>

                <div className="bg-white/5 rounded-xl p-4">
                  <h4 className="text-white font-medium mb-2">🔒 Meus dados estão seguros?</h4>
                  <p className="text-white/80 text-sm">
                    Sim! Todos os dados ficam armazenados localmente no seu navegador. Não temos acesso a eles.
                  </p>
                </div>

                <div className="bg-white/5 rounded-xl p-4">
                  <h4 className="text-white font-medium mb-2">📱 Funciona no celular?</h4>
                  <p className="text-white/80 text-sm">
                    Perfeitamente! O Wellvio é otimizado para funcionar em qualquer dispositivo.
                  </p>
                </div>

                <div className="bg-white/5 rounded-xl p-4">
                  <h4 className="text-white font-medium mb-2">🔄 Posso criar vários planos?</h4>
                  <p className="text-white/80 text-sm">
                    Sim! Após o primeiro pagamento, você pode criar quantos planos quiser gratuitamente.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recursos */}
          <Card className="bg-white/10 dark:bg-white/5 backdrop-blur-lg border-white/20 dark:border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Phone className="w-5 h-5 mr-2 text-orange-400" />
                Outros Recursos
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-3">
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center">
                      <span className="text-green-400 text-sm">📚</span>
                    </div>
                    <div>
                      <div className="text-white font-medium text-sm">Guias e Tutoriais</div>
                      <div className="text-white/60 text-xs">Como usar o app</div>
                    </div>
                  </div>
                  <span className="text-white/40 text-xs">Em breve</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center">
                      <span className="text-blue-400 text-sm">💬</span>
                    </div>
                    <div>
                      <div className="text-white font-medium text-sm">Chat ao Vivo</div>
                      <div className="text-white/60 text-xs">Suporte em tempo real</div>
                    </div>
                  </div>
                  <span className="text-white/40 text-xs">Em breve</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-purple-500/20 rounded-full flex items-center justify-center">
                      <span className="text-purple-400 text-sm">🎥</span>
                    </div>
                    <div>
                      <div className="text-white font-medium text-sm">Vídeo Tutoriais</div>
                      <div className="text-white/60 text-xs">Aprenda visualmente</div>
                    </div>
                  </div>
                  <span className="text-white/40 text-xs">Em breve</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Horário de Atendimento */}
          <Card className="bg-gradient-to-r from-green-500/10 to-blue-500/10 backdrop-blur-lg border-white/20 dark:border-white/10">
            <CardContent className="p-6 text-center">
              <h3 className="text-white font-bold text-lg mb-3">⏰ Horário de Atendimento</h3>
              <div className="space-y-2 text-white/80">
                <p>
                  <strong>Segunda a Sexta:</strong> 9h às 18h
                </p>
                <p>
                  <strong>Sábado:</strong> 9h às 14h
                </p>
                <p>
                  <strong>Domingo:</strong> Fechado
                </p>
              </div>
              <div className="mt-4 p-3 bg-white/10 rounded-xl">
                <p className="text-white/70 text-sm">📧 Emails são respondidos em até 24 horas</p>
              </div>
            </CardContent>
          </Card>

          {/* Feedback */}
          <Card className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 backdrop-blur-lg border-white/20 dark:border-white/10">
            <CardContent className="p-6 text-center">
              <h3 className="text-white font-bold text-lg mb-3">💝 Sua Opinião Importa</h3>
              <p className="text-white/80 mb-4">Ajude-nos a melhorar! Envie sugestões, críticas ou elogios.</p>
              <Button onClick={handleEmailContact} className="bg-white/20 text-white hover:bg-white/30 rounded-xl">
                <Mail className="w-4 h-4 mr-2" />
                Enviar Feedback
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

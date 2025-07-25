"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Sun, Moon, Monitor, Check } from "lucide-react"
import { useTheme } from "@/hooks/use-theme"

interface ThemeSelectionModalProps {
  isOpen: boolean
  onClose: () => void
}

export function ThemeSelectionModal({ isOpen, onClose }: ThemeSelectionModalProps) {
  const { theme, setTheme } = useTheme()
  // Inicializa selectedTheme com o tema ativo atual do useTheme
  const [selectedTheme, setSelectedTheme] = useState<"light" | "dark" | "system">(theme)

  // Atualiza selectedTheme se o tema global mudar enquanto o modal estiver aberto
  useEffect(() => {
    setSelectedTheme(theme)
  }, [theme])

  const themes = [
    {
      id: "light" as const,
      name: "Claro",
      description: "Tema claro e vibrante",
      icon: Sun,
      preview: "bg-gradient-to-br from-emerald-400 via-blue-500 to-purple-600",
    },
    {
      id: "dark" as const,
      name: "Escuro",
      description: "Tema escuro e elegante",
      icon: Moon,
      preview: "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900",
    },
    {
      id: "system" as const,
      name: "Sistema",
      description: "Segue o tema do dispositivo",
      icon: Monitor,
      preview: "bg-gradient-to-br from-slate-400 via-slate-600 to-slate-800",
    },
  ]

  const handleThemeSelect = (themeId: "light" | "dark" | "system") => {
    setSelectedTheme(themeId)
  }

  const handleConfirm = () => {
    setTheme(selectedTheme)
    localStorage.setItem("themeSelectedByUser", "true") // Marca como selecionado
    onClose()
  }

  const handleSkip = () => {
    // Se o usuário pular, significa que ele está satisfeito com o tema atual (provavelmente o detectado pelo sistema).
    localStorage.setItem("themeSelectedByUser", "true") // Marca como selecionado
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg border-white/20 dark:border-gray-700/30">
        <DialogHeader>
          <DialogTitle className="text-center text-xl font-bold text-gray-900 dark:text-white">
            🎨 Escolha seu tema
          </DialogTitle>
          <p className="text-center text-gray-600 dark:text-gray-300 text-sm">
            Personalize a aparência do app do seu jeito
          </p>
        </DialogHeader>

        <div className="space-y-3 py-4">
          {themes.map((themeOption) => {
            const IconComponent = themeOption.icon
            const isSelected = selectedTheme === themeOption.id

            return (
              <Card
                key={themeOption.id}
                className={`cursor-pointer transition-all duration-200 ${
                  isSelected
                    ? "ring-2 ring-blue-500 bg-blue-50/50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700"
                    : "hover:bg-gray-50 dark:hover:bg-gray-800/50 border-gray-200 dark:border-gray-700"
                }`}
                onClick={() => handleThemeSelect(themeOption.id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center space-x-4">
                    {/* Preview */}
                    <div
                      className={`w-12 h-12 rounded-lg ${themeOption.preview} flex items-center justify-center relative overflow-hidden`}
                    >
                      <IconComponent className="w-6 h-6 text-white drop-shadow-lg" />
                      {isSelected && (
                        <div className="absolute inset-0 bg-blue-500/20 flex items-center justify-center">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 dark:text-white">{themeOption.name}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{themeOption.description}</p>
                    </div>

                    {/* Selection indicator */}
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        isSelected ? "border-blue-500 bg-blue-500" : "border-gray-300 dark:border-gray-600"
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 text-white" />}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="flex space-x-3 pt-4">
          <Button
            variant="outline"
            onClick={handleSkip}
            className="flex-1 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 bg-transparent"
          >
            Depois
          </Button>
          <Button onClick={handleConfirm} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">
            Confirmar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

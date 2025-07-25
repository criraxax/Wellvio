"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogOverlay } from "@/components/ui/dialog"
import { Calendar, Scale, Ruler, ArrowRight, User } from "lucide-react"

interface PhysicalData {
  idade: string
  peso: string
  altura: string
}

interface PhysicalDataModalProps {
  isOpen: boolean
  onComplete: (data: PhysicalData) => void
}

export function PhysicalDataModal({ isOpen, onComplete }: PhysicalDataModalProps) {
  const [physicalData, setPhysicalData] = useState<PhysicalData>({
    idade: "",
    peso: "",
    altura: "",
  })

  const updatePhysicalData = (field: keyof PhysicalData, value: string) => {
    setPhysicalData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = () => {
    if (physicalData.idade && physicalData.peso && physicalData.altura) {
      onComplete(physicalData)
    }
  }

  const isFormValid = physicalData.idade && physicalData.peso && physicalData.altura

  return (
    <Dialog open={isOpen}>
      <DialogOverlay className="bg-black/50 backdrop-blur-sm" />
      <DialogContent className="max-w-md mx-auto bg-transparent border-none shadow-none p-0">
        <div className="bg-gradient-to-br from-emerald-400 via-blue-500 to-purple-600 p-1 rounded-3xl">
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 rounded-3xl">
            <CardHeader className="text-center pb-6">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center mx-auto mb-4">
                <User className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Vamos conhecer mais você! 👋</h2>
              <p className="text-white/80">Precisamos de alguns dados para personalizar sua experiência</p>
            </CardHeader>

            <CardContent className="space-y-6 p-6">
              <div>
                <Label htmlFor="idade" className="text-white text-lg font-medium mb-3 block">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  Idade
                </Label>
                <Input
                  id="idade"
                  type="number"
                  placeholder="Ex: 30"
                  value={physicalData.idade}
                  onChange={(e) => updatePhysicalData("idade", e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 text-lg py-4 rounded-2xl backdrop-blur-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="peso" className="text-white text-lg font-medium mb-3 block">
                    <Scale className="w-4 h-4 inline mr-2" />
                    Peso (kg)
                  </Label>
                  <Input
                    id="peso"
                    type="number"
                    placeholder="Ex: 75"
                    value={physicalData.peso}
                    onChange={(e) => updatePhysicalData("peso", e.target.value)}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50 text-lg py-4 rounded-2xl backdrop-blur-lg"
                  />
                </div>

                <div>
                  <Label htmlFor="altura" className="text-white text-lg font-medium mb-3 block">
                    <Ruler className="w-4 h-4 inline mr-2" />
                    Altura (cm)
                  </Label>
                  <Input
                    id="altura"
                    type="number"
                    placeholder="Ex: 170"
                    value={physicalData.altura}
                    onChange={(e) => updatePhysicalData("altura", e.target.value)}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50 text-lg py-4 rounded-2xl backdrop-blur-lg"
                  />
                </div>
              </div>

              <Button
                onClick={handleSubmit}
                disabled={!isFormValid}
                size="lg"
                className="w-full bg-white text-gray-900 hover:bg-white/90 font-semibold py-4 text-lg rounded-2xl shadow-xl disabled:opacity-50 disabled:cursor-not-allowed mt-8"
              >
                Continuar
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>

              <p className="text-white/60 text-sm text-center">
                Esses dados nos ajudam a criar planos mais precisos para você
              </p>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  )
}

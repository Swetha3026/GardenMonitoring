"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { useToast } from "@/components/ui/use-toast"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"

export default function AddPlantPage() {
  const [plantName, setPlantName] = useState("")
  const [soilType, setSoilType] = useState("")
  const [moistureLevel, setMoistureLevel] = useState(50)
  const [temperatureLevel, setTemperatureLevel] = useState(25)
  const [nitrogenLevel, setNitrogenLevel] = useState(50)
  const [phosphorusLevel, setPhosphorusLevel] = useState(50)
  const [potassiumLevel, setPotassiumLevel] = useState(50)
  const [isLoading, setIsLoading] = useState(false)

  const router = useRouter()
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!plantName || !soilType) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    // Simulate API call to save plant data
    try {
      // In a real app, this would be an API call to your backend
      await new Promise((resolve) => setTimeout(resolve, 1000))

      toast({
        title: "Success",
        description: "Plant data saved successfully!",
      })

      router.push("/dashboard")
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save plant data. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <DashboardShell>
      <DashboardHeader heading="Add New Plant" text="Enter details about your plant for monitoring" />

      <Card>
        <CardHeader>
          <CardTitle>Plant Information</CardTitle>
          <CardDescription>Enter the details of your plant and initial sensor readings</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="plant-name">Plant Name</Label>
                <Input
                  id="plant-name"
                  placeholder="e.g., Tomato, Cucumber"
                  value={plantName}
                  onChange={(e) => setPlantName(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="soil-type">Soil Type</Label>
                <Select value={soilType} onValueChange={setSoilType} required>
                  <SelectTrigger id="soil-type">
                    <SelectValue placeholder="Select soil type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="loamy">Loamy</SelectItem>
                    <SelectItem value="sandy">Sandy</SelectItem>
                    <SelectItem value="clay">Clay</SelectItem>
                    <SelectItem value="silty">Silty</SelectItem>
                    <SelectItem value="peaty">Peaty</SelectItem>
                    <SelectItem value="chalky">Chalky</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label htmlFor="moisture-level">Moisture Level (%)</Label>
                  <span>{moistureLevel}%</span>
                </div>
                <Slider
                  id="moisture-level"
                  min={0}
                  max={100}
                  step={1}
                  value={[moistureLevel]}
                  onValueChange={(value) => setMoistureLevel(value[0])}
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label htmlFor="temperature-level">Temperature (°C)</Label>
                  <span>{temperatureLevel}°C</span>
                </div>
                <Slider
                  id="temperature-level"
                  min={0}
                  max={50}
                  step={0.1}
                  value={[temperatureLevel]}
                  onValueChange={(value) => setTemperatureLevel(value[0])}
                />
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-medium">Nutrient Levels</h3>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label htmlFor="nitrogen-level">Nitrogen Level (N)</Label>
                  <span>{nitrogenLevel}</span>
                </div>
                <Slider
                  id="nitrogen-level"
                  min={0}
                  max={100}
                  step={1}
                  value={[nitrogenLevel]}
                  onValueChange={(value) => setNitrogenLevel(value[0])}
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label htmlFor="phosphorus-level">Phosphorus Level (P)</Label>
                  <span>{phosphorusLevel}</span>
                </div>
                <Slider
                  id="phosphorus-level"
                  min={0}
                  max={100}
                  step={1}
                  value={[phosphorusLevel]}
                  onValueChange={(value) => setPhosphorusLevel(value[0])}
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label htmlFor="potassium-level">Potassium Level (K)</Label>
                  <span>{potassiumLevel}</span>
                </div>
                <Slider
                  id="potassium-level"
                  min={0}
                  max={100}
                  step={1}
                  value={[potassiumLevel]}
                  onValueChange={(value) => setPotassiumLevel(value[0])}
                />
              </div>
            </div>

            <div className="flex justify-end space-x-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
                className="border-green-600 text-green-600"
              >
                Cancel
              </Button>
              <Button type="submit" className="bg-green-600 hover:bg-green-700" disabled={isLoading}>
                {isLoading ? "Saving..." : "Save Plant Data"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </DashboardShell>
  )
}

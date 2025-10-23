import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import Image from "next/image"
import { Button } from "@/components/ui/button"

interface PlantStatusCardProps {
  name: string
  image: string
  moisture: number
  temperature: number
  nitrogen: number
  phosphorus: number
  potassium: number
}

export function PlantStatusCard({
  name,
  image,
  moisture,
  temperature,
  nitrogen,
  phosphorus,
  potassium,
}: PlantStatusCardProps) {
  return (
    <Card className="overflow-hidden">
      <div className="relative h-48 w-full">
        <Image src={image || "/placeholder.svg"} alt={name} fill className="object-cover" />
      </div>
      <CardHeader>
        <CardTitle>{name}</CardTitle>
        <CardDescription>Current plant status</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Moisture</span>
            <span className="text-sm text-muted-foreground">{moisture}%</span>
          </div>
          <Progress value={moisture} className="h-2" />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Temperature</span>
            <span className="text-sm text-muted-foreground">{temperature}°C</span>
          </div>
          <Progress value={(temperature / 50) * 100} className="h-2" />
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="space-y-1">
            <span className="text-xs font-medium">Nitrogen</span>
            <Progress value={nitrogen} className="h-2" />
            <span className="text-xs text-muted-foreground">{nitrogen}%</span>
          </div>

          <div className="space-y-1">
            <span className="text-xs font-medium">Phosphorus</span>
            <Progress value={phosphorus} className="h-2" />
            <span className="text-xs text-muted-foreground">{phosphorus}%</span>
          </div>

          <div className="space-y-1">
            <span className="text-xs font-medium">Potassium</span>
            <Progress value={potassium} className="h-2" />
            <span className="text-xs text-muted-foreground">{potassium}%</span>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button
          variant="outline"
          className="w-full border-green-600 text-green-600 hover:bg-green-50 dark:hover:bg-green-950"
        >
          View Details
        </Button>
      </CardFooter>
    </Card>
  )
}

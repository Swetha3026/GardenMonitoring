import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface Recommendation {
  plant: string
  action: string
  details: string
}

interface RecommendationsCardProps {
  title: string
  recommendations: Recommendation[]
}

export function RecommendationsCard({ title, recommendations }: RecommendationsCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>AI-powered recommendations for your garden</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recommendations.map((recommendation, index) => (
            <div key={index} className="rounded-lg border p-4">
              <div className="font-medium">{recommendation.plant}</div>
              <div className="mt-1 text-sm font-semibold text-green-600 dark:text-green-400">
                {recommendation.action}
              </div>
              <div className="mt-2 text-sm text-muted-foreground">{recommendation.details}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

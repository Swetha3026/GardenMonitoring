"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { PlantStatusCard } from "@/components/plant-status-card"
import { RecentReadingsTable } from "@/components/recent-readings-table"
import { SensorDataChart } from "@/components/sensor-data-chart"
import { RecommendationsCard } from "@/components/recommendations-card"

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <DashboardShell>
      <DashboardHeader heading="Garden Dashboard" text="Monitor and manage your vegetable garden">
        <Link href="/dashboard/add-plant">
          <Button className="bg-green-600 hover:bg-green-700">Add New Plant</Button>
        </Link>
      </DashboardHeader>

      <Tabs defaultValue="overview" className="space-y-4" onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="plants">My Plants</TabsTrigger>
          <TabsTrigger value="sensors">Sensor Data</TabsTrigger>
          <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Temperature</CardTitle>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="h-4 w-4 text-green-600"
                >
                  <path d="M12 2v10.5" />
                  <path d="M12 19a4 4 0 0 0 0-8" />
                  <path d="M12 22a7 7 0 0 0 0-14" />
                </svg>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">24.5°C</div>
                <p className="text-xs text-muted-foreground">+2.1% from yesterday</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Soil Moisture</CardTitle>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="h-4 w-4 text-blue-600"
                >
                  <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
                </svg>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">68%</div>
                <p className="text-xs text-muted-foreground">-3.2% from yesterday</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Light Level</CardTitle>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="h-4 w-4 text-yellow-600"
                >
                  <circle cx="12" cy="12" r="5" />
                  <path d="M12 1v2" />
                  <path d="M12 21v2" />
                  <path d="M4.22 4.22l1.42 1.42" />
                  <path d="M18.36 18.36l1.42 1.42" />
                  <path d="M1 12h2" />
                  <path d="M21 12h2" />
                  <path d="M4.22 19.78l1.42-1.42" />
                  <path d="M18.36 5.64l1.42-1.42" />
                </svg>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">82%</div>
                <p className="text-xs text-muted-foreground">+5.1% from yesterday</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Humidity</CardTitle>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="h-4 w-4 text-teal-600"
                >
                  <path d="M8 2v2" />
                  <path d="M16 2v2" />
                  <path d="M8 9h8" />
                  <path d="M8 13h6" />
                  <path d="M8 17h4" />
                  <rect width="18" height="18" x="3" y="4" rx="2" />
                </svg>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">65%</div>
                <p className="text-xs text-muted-foreground">+0.5% from yesterday</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="lg:col-span-4">
              <CardHeader>
                <CardTitle>Sensor Readings</CardTitle>
                <CardDescription>Environmental data over the last 7 days</CardDescription>
              </CardHeader>
              <CardContent>
                <SensorDataChart />
              </CardContent>
            </Card>

            <Card className="lg:col-span-3">
              <CardHeader>
                <CardTitle>Recent Readings</CardTitle>
                <CardDescription>Latest sensor data from your garden</CardDescription>
              </CardHeader>
              <CardContent>
                <RecentReadingsTable />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="plants" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <PlantStatusCard
              name="Tomato"
              image="/placeholder.svg?height=200&width=200"
              moisture={68}
              temperature={24.5}
              nitrogen={45}
              phosphorus={30}
              potassium={35}
            />

            <PlantStatusCard
              name="Cucumber"
              image="/placeholder.svg?height=200&width=200"
              moisture={72}
              temperature={23.8}
              nitrogen={40}
              phosphorus={25}
              potassium={30}
            />

            <PlantStatusCard
              name="Bell Pepper"
              image="/placeholder.svg?height=200&width=200"
              moisture={65}
              temperature={25.2}
              nitrogen={50}
              phosphorus={35}
              potassium={40}
            />
          </div>
        </TabsContent>

        <TabsContent value="sensors" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Detailed Sensor Data</CardTitle>
              <CardDescription>View and analyze all sensor readings</CardDescription>
            </CardHeader>
            <CardContent>
              <SensorDataChart />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recommendations" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <RecommendationsCard
              title="Watering Recommendations"
              recommendations={[
                {
                  plant: "Tomato",
                  action: "Water now",
                  details: "Soil moisture is below optimal level (68%). Water with 500ml.",
                },
                {
                  plant: "Cucumber",
                  action: "Water tomorrow",
                  details: "Soil moisture is at optimal level (72%). Next watering recommended in 24 hours.",
                },
                {
                  plant: "Bell Pepper",
                  action: "Water now",
                  details: "Soil moisture is below optimal level (65%). Water with 400ml.",
                },
              ]}
            />

            <RecommendationsCard
              title="Fertilizer Recommendations"
              recommendations={[
                {
                  plant: "Tomato",
                  action: "Add nitrogen-rich fertilizer",
                  details: "Nitrogen levels are below optimal. Add 10g of organic nitrogen fertilizer.",
                },
                {
                  plant: "Cucumber",
                  action: "Add balanced NPK fertilizer",
                  details: "All nutrient levels are slightly below optimal. Add 15g of balanced fertilizer.",
                },
                {
                  plant: "Bell Pepper",
                  action: "No action needed",
                  details: "All nutrient levels are within optimal range.",
                },
              ]}
            />
          </div>
        </TabsContent>
      </Tabs>
    </DashboardShell>
  )
}

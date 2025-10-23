import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-green-100 dark:from-green-950 dark:to-green-900">
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="mb-8">
            <Image
              src="/placeholder.svg?height=120&width=120"
              alt="Garden Monitoring Logo"
              width={120}
              height={120}
              className="mx-auto"
            />
          </div>
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-green-800 dark:text-green-300 md:text-6xl">
            Smart Garden Monitoring
          </h1>
          <p className="mb-8 max-w-2xl text-lg text-green-700 dark:text-green-400">
            Monitor your vegetable garden with IoT sensors and get intelligent recommendations for watering and
            fertilization based on real-time data.
          </p>
          <div className="flex flex-col space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
            <Link href="/login">
              <Button size="lg" className="bg-green-600 hover:bg-green-700">
                Get Started
              </Button>
            </Link>
            <Link href="/about">
              <Button
                size="lg"
                variant="outline"
                className="border-green-600 text-green-600 hover:bg-green-100 dark:hover:bg-green-800"
              >
                Learn More
              </Button>
            </Link>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-8 md:grid-cols-3">
          <Card className="border-green-200 bg-white/80 backdrop-blur-sm dark:border-green-800 dark:bg-green-950/50">
            <CardContent className="flex flex-col items-center p-6 text-center">
              <div className="mb-4 rounded-full bg-green-100 p-3 dark:bg-green-800">
                <svg
                  className="h-8 w-8 text-green-600 dark:text-green-300"
                  fill="none"
                  height="24"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12 19c0-4.2-2.8-7-7-7a6.96 6.96 0 0 0-3 .7" />
                  <path d="M19 19c0-7-5.6-13-13-13a12.27 12.27 0 0 0-3 .4" />
                  <path d="M19 19a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-medium text-green-800 dark:text-green-300">Real-time Monitoring</h3>
              <p className="text-green-600 dark:text-green-400">
                Track soil moisture, temperature, and nutrient levels in real-time with IoT sensors.
              </p>
            </CardContent>
          </Card>

          <Card className="border-green-200 bg-white/80 backdrop-blur-sm dark:border-green-800 dark:bg-green-950/50">
            <CardContent className="flex flex-col items-center p-6 text-center">
              <div className="mb-4 rounded-full bg-green-100 p-3 dark:bg-green-800">
                <svg
                  className="h-8 w-8 text-green-600 dark:text-green-300"
                  fill="none"
                  height="24"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                  <path d="M3.29 7 12 12l8.71-5" />
                  <path d="M12 22V12" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-medium text-green-800 dark:text-green-300">Smart Recommendations</h3>
              <p className="text-green-600 dark:text-green-400">
                Get AI-powered recommendations for watering and fertilization based on plant needs.
              </p>
            </CardContent>
          </Card>

          <Card className="border-green-200 bg-white/80 backdrop-blur-sm dark:border-green-800 dark:bg-green-950/50">
            <CardContent className="flex flex-col items-center p-6 text-center">
              <div className="mb-4 rounded-full bg-green-100 p-3 dark:bg-green-800">
                <svg
                  className="h-8 w-8 text-green-600 dark:text-green-300"
                  fill="none"
                  height="24"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M3 3v18h18" />
                  <path d="m19 9-5 5-4-4-3 3" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-medium text-green-800 dark:text-green-300">Data Visualization</h3>
              <p className="text-green-600 dark:text-green-400">
                View historical data and trends to understand your garden's health over time.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

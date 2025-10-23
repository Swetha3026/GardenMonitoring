import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export function RecentReadingsTable() {
  const readings = [
    {
      id: 1,
      timestamp: "2023-05-15 14:30",
      sensor: "Temperature",
      value: "24.5°C",
      status: "Normal",
    },
    {
      id: 2,
      timestamp: "2023-05-15 14:30",
      sensor: "Soil Moisture",
      value: "68%",
      status: "Low",
    },
    {
      id: 3,
      timestamp: "2023-05-15 14:30",
      sensor: "Light Level",
      value: "82%",
      status: "Normal",
    },
    {
      id: 4,
      timestamp: "2023-05-15 14:30",
      sensor: "Humidity",
      value: "65%",
      status: "Normal",
    },
    {
      id: 5,
      timestamp: "2023-05-15 14:30",
      sensor: "Nitrogen",
      value: "45%",
      status: "Low",
    },
  ]

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Time</TableHead>
          <TableHead>Sensor</TableHead>
          <TableHead>Value</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {readings.map((reading) => (
          <TableRow key={reading.id}>
            <TableCell className="font-medium">{reading.timestamp}</TableCell>
            <TableCell>{reading.sensor}</TableCell>
            <TableCell>{reading.value}</TableCell>
            <TableCell>
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  reading.status === "Normal"
                    ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                    : reading.status === "Low"
                      ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
                      : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
                }`}
              >
                {reading.status}
              </span>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

import { appointments } from "@/lib/data"
import { DataTable } from "./data-table"
import { columns } from "./columns"

export default function AppointmentsPage() {
  return (
    <div className="container mx-auto py-2">
      <DataTable columns={columns} data={appointments} />
    </div>
  )
}

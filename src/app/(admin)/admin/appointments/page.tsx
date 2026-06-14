
'use client';

import { DataTable } from "./data-table"
import { columns } from "./columns"
import { mockAppointments } from "@/lib/mock-data";

export default function AppointmentsPage() {
  // Explicitly using mock data for the prototype
  const appointments = mockAppointments;
  const isLoading = false;
  const error = null;

  if (error) {
    return <div className="p-4">Error loading appointments. Please try again later.</div>
  }

  return (
    <div className="container mx-auto py-2">
      <DataTable columns={columns} data={appointments || []} isLoading={isLoading} />
    </div>
  )
}

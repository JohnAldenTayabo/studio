'use client';

import { DataTable } from "./data-table"
import { columns } from "./columns"
import { mockAppointments } from "@/lib/mock-data";

export default function AppointmentsPage() {
  // Using mock data instead of fetching from Firebase
  const appointments = mockAppointments;
  const isLoading = false; // Data is available immediately
  const error = null;

  if (error) {
    return <div>Error: {error.message}</div>
  }

  return (
    <div className="container mx-auto py-2">
      <DataTable columns={columns} data={appointments || []} isLoading={isLoading} />
    </div>
  )
}

'use client';

import { DataTable } from "./data-table"
import { columns } from "./columns"
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";

export default function AppointmentsPage() {
  const firestore = useFirestore();
  const appointmentsCollection = useMemoFirebase(() => collection(firestore, 'appointments'), [firestore]);
  const { data: appointments, isLoading, error } = useCollection(appointmentsCollection);

  if (error) {
    return <div>Error: {error.message}</div>
  }

  return (
    <div className="container mx-auto py-2">
      <DataTable columns={columns} data={appointments || []} isLoading={isLoading} />
    </div>
  )
}

'use client';

import { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { appointments } from "@/lib/data"
import type { Appointment } from "@/lib/data"
import { CalendarPlus, Clock, FileText, CheckCircle } from "lucide-react"

const statusColors: { [key: string]: 'default' | 'secondary' | 'destructive' | 'outline' } = {
  Confirmed: 'default',
  Pending: 'secondary',
  Completed: 'outline',
  Cancelled: 'destructive',
};

const serviceIcons: { [key: string]: React.ReactNode } = {
  'SOG': <FileText className="h-4 w-4 text-muted-foreground" />,
  'Prospectus Evaluation': <CheckCircle className="h-4 w-4 text-muted-foreground" />
};

export default function StudentDashboard() {
  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    // This code runs only on the client
    setUserRole(localStorage.getItem('user_role'));
  }, []);

  const studentAppointments = appointments.slice(0, 3); // Mock: show first 3 appointments for this student
  const upcomingAppointments = studentAppointments.filter(a => a.status === 'Confirmed' || a.status === 'Pending');
  const pastAppointments = studentAppointments.filter(a => a.status === 'Completed' || a.status === 'Cancelled');

  return (
    <div className="grid flex-1 items-start gap-4 md:gap-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold font-headline tracking-tight">Your Dashboard</h1>
        {userRole === 'student' && (
          <Button asChild>
            <Link href="/book-appointment">
              <CalendarPlus className="mr-2 h-4 w-4" />
              Book New Appointment
            </Link>
          </Button>
        )}
      </div>

      <div className="space-y-6">
        <section>
          <h2 className="text-xl font-semibold mb-4 font-headline">Upcoming Appointments</h2>
          {upcomingAppointments.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {upcomingAppointments.map(app => (
                <Card key={app.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{app.service}</CardTitle>
                      <Badge variant={statusColors[app.status]}>{app.status}</Badge>
                    </div>
                    <CardDescription>
                      {new Date(app.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{app.time}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 border-2 border-dashed rounded-lg">
              <p className="text-muted-foreground">You have no upcoming appointments.</p>
              {userRole === 'student' && (
                <Button variant="link" asChild className="mt-2">
                  <Link href="/book-appointment">Book one now</Link>
                </Button>
              )}
            </div>
          )}
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4 font-headline">Past Appointments</h2>
          {pastAppointments.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {pastAppointments.map(app => (
                    <Card key={app.id} className="bg-muted">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-lg">{app.service}</CardTitle>
                                <Badge variant={statusColors[app.status]}>{app.status}</Badge>
                            </div>
                            <CardDescription>
                                {new Date(app.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            <span>{app.time}</span>
                        </CardContent>
                    </Card>
                ))}
            </div>
          ) : (
            <div className="text-center py-12 border-2 border-dashed rounded-lg">
              <p className="text-muted-foreground">No past appointments to show.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

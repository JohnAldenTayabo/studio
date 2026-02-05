'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Textarea } from '@/components/ui/textarea';

const timeSlots = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
];

export default function BookAppointmentPage() {
  const [service, setService] = useState<string>();
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [time, setTime] = useState<string>();
  const [notes, setNotes] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!service || !date || !time) {
      toast({
        variant: 'destructive',
        title: 'Missing Information',
        description: 'Please select a service, date, and time.',
      });
      return;
    }

    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      toast({
        title: 'Appointment Booked!',
        description: `Your ${service} appointment is set for ${date.toLocaleDateString()} at ${time}.`,
      });
      router.push('/dashboard');
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div>
       <h1 className="text-2xl font-bold font-headline tracking-tight mb-6">Book an Appointment</h1>
       <Card className="mx-auto max-w-3xl">
        <CardHeader>
          <CardTitle>New Appointment</CardTitle>
          <CardDescription>Fill out the form below to schedule your visit.</CardDescription>
        </CardHeader>
        <form onSubmit={handleBooking}>
          <CardContent className="space-y-8">
            <div className="space-y-2">
              <Label htmlFor="service">Service Type</Label>
              <Select onValueChange={setService} value={service}>
                <SelectTrigger id="service" className="max-w-sm">
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="SOG">SOG (Summary of Grades)</SelectItem>
                  <SelectItem value="Prospectus Evaluation">Prospectus Evaluation</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-4">
              <Label>Date</Label>
              <div className="flex justify-center">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    className="rounded-md border"
                    disabled={(day) => day < new Date() || day.getDay() === 0 || day.getDay() === 6}
                  />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Available Time Slots</Label>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                {timeSlots.map(slot => (
                  <Button
                    key={slot}
                    type="button"
                    variant={time === slot ? 'default' : 'outline'}
                    onClick={() => setTime(slot)}
                    className={cn(time === slot && "bg-primary text-primary-foreground")}
                  >
                    {slot}
                  </Button>
                ))}
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="notes">Additional Notes (Optional)</Label>
              <Textarea
                id="notes"
                placeholder="Enter any additional information or notes for your appointment..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
              />
            </div>

            <Button type="submit" className="w-full" disabled={isLoading || !service || !date || !time}>
              {isLoading ? 'Booking...' : 'Confirm Appointment'}
            </Button>
          </CardContent>
        </form>
      </Card>
    </div>
  );
}

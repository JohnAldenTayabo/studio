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
import { Input } from '@/components/ui/input';

const timeSlots = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
];

export default function BookAppointmentPage() {
  const [name, setName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [email, setEmail] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [service, setService] = useState<string>();
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [time, setTime] = useState<string>();
  const [notes, setNotes] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!service || !date || !time || !name || !studentId || !email || !contactNumber) {
      toast({
        variant: 'destructive',
        title: 'Missing Information',
        description: 'Please fill out all required fields.',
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
    <div className='flex flex-col items-center w-full p-4'>
       <h1 className="text-2xl font-bold font-headline tracking-tight mb-6 self-start max-w-5xl w-full">Book an Appointment</h1>
       <Card className="w-full max-w-5xl">
        <CardHeader>
          <CardTitle>New Appointment</CardTitle>
          <CardDescription>Fill out the form below to schedule your visit.</CardDescription>
        </CardHeader>
        <form onSubmit={handleBooking}>
          <CardContent className="grid md:grid-cols-2 gap-8">
            {/* Left Column: Information */}
            <div className="space-y-6">
                {/* Information Section */}
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold">Information</h2>
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Enter your full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="studentId">Student ID</Label>
                    <Input
                      id="studentId"
                      type="text"
                      placeholder="Enter your student ID"
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contactNumber">Contact Number</Label>
                    <Input
                      id="contactNumber"
                      type="tel"
                      placeholder="Enter your contact number"
                      value={contactNumber}
                      onChange={(e) => setContactNumber(e.target.value)}
                      required
                    />
                  </div>
                </div>

                 <div className="space-y-2">
                    <Label htmlFor="service">Service</Label>
                    <Select onValueChange={setService} value={service}>
                        <SelectTrigger id="service">
                        <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                        <SelectItem value="SOG">SOG (Summary of Grades)</SelectItem>
                        <SelectItem value="Prospectus Evaluation">Prospectus Evaluation</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Additional Notes</Label>
                  <Textarea
                    id="notes"
                    placeholder="Enter any additional information or notes for your appointment..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                  />
                </div>
            </div>

            {/* Right Column: Calendar and Time */}
            <div className="space-y-6">
                <div className='space-y-2 flex flex-col items-center'>
                    <Label>Select a Date</Label>
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        className="rounded-md border"
                        disabled={(date) => date < new Date(new Date().setHours(0,0,0,0))}
                    />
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

                <Button type="submit" className="w-full" disabled={isLoading || !service || !date || !time}>
                    {isLoading ? 'Booking...' : 'Confirm Appointment'}
                </Button>
            </div>
          </CardContent>
        </form>
      </Card>
    </div>
  );
}

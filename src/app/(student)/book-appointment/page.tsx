'use client';

import { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Upload, X, FileText, Loader2 } from 'lucide-react';
import { useUser, useFirestore, useFirebase } from '@/firebase';
import { collection, doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { getStorage, ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";

const timeSlots = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
];

export default function BookAppointmentPage() {
  const [service, setService] = useState<string>('');
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [time, setTime] = useState<string>('');
  const [name, setName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [email, setEmail] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { toast } = useToast();
  const router = useRouter();
  const { user } = useUser();
  const firestore = useFirestore();
  const { firebaseApp } = useFirebase();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
       toast({
        variant: 'destructive',
        title: 'Not Authenticated',
        description: 'You must be logged in to book an appointment.',
      });
      return;
    }
    if (!service || !date || !time || !name || !studentId || !email || !contactNumber) {
      toast({
        variant: 'destructive',
        title: 'Missing Information',
        description: 'Please fill out all required fields.',
      });
      return;
    }

    setIsLoading(true);

    try {
      let documentUrl = '';
      if (selectedFile) {
        const storage = getStorage(firebaseApp);
        const filePath = `appointment-documents/${user.uid}/${Date.now()}-${selectedFile.name}`;
        const storageRef = ref(storage, filePath);
        const uploadTask = uploadBytesResumable(storageRef, selectedFile);
        
        await uploadTask;
        documentUrl = await getDownloadURL(uploadTask.snapshot.ref);
      }

      const appointmentDateTime = new Date(date);
      const [timeValue, period] = time.split(' ');
      let [hours, minutes] = timeValue.split(':').map(Number);
      if (period === 'PM' && hours !== 12) {
        hours += 12;
      }
      if (period === 'AM' && hours === 12) {
        hours = 0;
      }
      appointmentDateTime.setHours(hours, minutes, 0, 0);

      const appointmentsCollection = collection(firestore, 'appointments');
      const newAppointmentRef = doc(appointmentsCollection);

      const newAppointment = {
        id: newAppointmentRef.id,
        studentId: user.uid,
        studentName: name,
        studentEmail: email,
        studentIdNumber: studentId,
        contactNumber: contactNumber,
        serviceId: service.toLowerCase().replace(/ /g, '-'),
        serviceName: service,
        appointmentDateTime: appointmentDateTime.toISOString(),
        status: 'Pending',
        documentUrl: documentUrl,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      await setDoc(newAppointmentRef, newAppointment);

      toast({
        title: 'Appointment Booked!',
        description: `Your ${service} appointment is set for ${date.toLocaleDateString()} at ${time}.`,
      });
      router.push('/dashboard');

    } catch (error) {
      console.error("Booking error:", error);
      toast({
        variant: 'destructive',
        title: 'Booking Failed',
        description: 'An error occurred while booking your appointment. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto py-6 px-4">
      <h1 className="text-2xl font-bold font-headline tracking-tight mb-6">Book an Appointment</h1>
      <Card className="mx-auto max-w-4xl">
        <CardHeader>
          <CardTitle>New Appointment</CardTitle>
          <CardDescription>Fill out the form below to schedule your visit.</CardDescription>
        </CardHeader>
        <form onSubmit={handleBooking}>
          <CardContent className="space-y-6">
            {/* Service Type */}
            <div className="space-y-2">
              <Label htmlFor="service">Service Type</Label>
              <Select onValueChange={setService} value={service}>
                <SelectTrigger id="service" className="w-full md:max-w-sm">
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="SOG">SOG (Summary of Grades)</SelectItem>
                  <SelectItem value="Prospectus Evaluation">Prospectus Evaluation</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Date & Time Selection - Responsive Layout */}
            <div className="space-y-4">
              <Label>Appointment Date & Time</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Calendar */}
                <div className="flex justify-center">
                  <div className="border rounded-md">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      fromDate={new Date()}
                      className="rounded-md"
                    />
                  </div>
                </div>
                
                {/* Time Slots */}
                <div className="space-y-2">
                  <Label className="text-sm text-muted-foreground">Available Time Slots</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {timeSlots.map(slot => (
                      <Button
                        key={slot}
                        type="button"
                        variant={time === slot ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setTime(slot)}
                        className={cn(time === slot && "bg-primary text-primary-foreground")}
                      >
                        {slot}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* User Information */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Your Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              
              {/* File Upload - Replaced Notes */}
              <div className="space-y-2">
                <Label htmlFor="document">Add a Document</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
                  {selectedFile ? (
                    <div className="flex items-center justify-center gap-3">
                      <FileText className="h-8 w-8 text-blue-500" />
                      <div className="flex-1 text-left">
                        <p className="font-medium text-sm">{selectedFile.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {(selectedFile.size / 1024).toFixed(1)} KB
                        </p>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={handleRemoveFile}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ) : (
                    <>
                      <input
                        ref={fileInputRef}
                        id="document"
                        type="file"
                        className="hidden"
                        onChange={handleFileChange}
                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                      />
                      <Upload className="h-10 w-10 mx-auto text-gray-400 mb-2" />
                      <p className="text-sm text-gray-600 mb-1">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-xs text-muted-foreground">
                        PDF, DOC, DOCX, JPG, or PNG (max. 10MB)
                      </p>
                      <Button
                        type="button"
                        variant="outline"
                        className="mt-4"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        Select File
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </div>
            
            <Button type="submit" className="w-full" disabled={isLoading || !service || !date || !time}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isLoading ? 'Booking...' : 'Confirm Appointment'}
            </Button>
          </CardContent>
        </form>
      </Card>
    </div>
  );
}

    
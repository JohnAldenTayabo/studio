export type Appointment = {
  id: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  studentIdNumber: string;
  contactNumber: string;
  serviceId: string;
  serviceName: 'SOG' | 'Prospectus Evaluation';
  appointmentDateTime: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  documentUrl?: string;
  createdAt: any; // Firestore ServerTimestamp
  updatedAt: any; // Firestore ServerTimestamp
};

    
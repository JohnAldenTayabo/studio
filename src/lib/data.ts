export type Appointment = {
  id: string;
  student: {
    name: string;
    email: string;
    avatar: string;
  };
  service: 'SOG' | 'Prospectus Evaluation';
  date: string;
  time: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
};

export const appointments: Appointment[] = [
  {
    id: 'APP-001',
    student: {
      name: 'Maria Clara',
      email: 'm.clara@example.com',
      avatar: 'avatar-1',
    },
    service: 'SOG',
    date: '2024-07-28',
    time: '10:00 AM',
    status: 'Confirmed',
  },
  {
    id: 'APP-002',
    student: {
      name: 'Juan Crisostomo',
      email: 'jc.ibarra@example.com',
      avatar: 'avatar-2',
    },
    service: 'Prospectus Evaluation',
    date: '2024-07-28',
    time: '11:00 AM',
    status: 'Pending',
  },
  {
    id: 'APP-003',
    student: {
      name: 'Damaso Verdolagas',
      email: 'padre.damaso@example.com',
      avatar: 'avatar-3',
    },
    service: 'SOG',
    date: '2024-07-29',
    time: '09:00 AM',
    status: 'Completed',
  },
  {
    id: 'APP-004',
    student: {
      name: 'Elias',
      email: 'elias.pilot@example.com',
      avatar: 'avatar-4',
    },
    service: 'Prospectus Evaluation',
    date: '2024-07-30',
    time: '02:00 PM',
    status: 'Confirmed',
  },
  {
    id: 'APP-005',
    student: {
      name: 'Sisa',
      email: 'sisa.mother@example.com',
      avatar: 'avatar-5',
    },
    service: 'SOG',
    date: '2024-07-30',
    time: '03:00 PM',
    status: 'Cancelled',
  },
  {
    id: 'APP-006',
    student: {
      name: 'Basilio',
      email: 'basilio.doc@example.com',
      avatar: 'avatar-2',
    },
    service: 'SOG',
    date: '2024-08-01',
    time: '10:30 AM',
    status: 'Pending',
  },
  {
    id: 'APP-007',
    student: {
      name: 'Crispin',
      email: 'crispin.bell@example.com',
      avatar: 'avatar-4',
    },
    service: 'Prospectus Evaluation',
    date: '2024-08-02',
    time: '11:30 AM',
    status: 'Confirmed',
  },
];

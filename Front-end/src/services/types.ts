export type UserRole = 'Radiologist' | 'Doctor';

export interface User {
  name: string;
  role: UserRole;
}

export type ScanStatus = 'Pending' | 'Completed' | 'uploaded' | 'queued' | 'processing' | 'completed' | 'failed';

export interface Scan {
  id: string;
  patientId: string;
  patientName: string;
  patientAge: number;
  patientGender: 'Male' | 'Female' | 'Other';
  imageUrl: string;
  status: ScanStatus | 'uploaded' | 'queued' | 'processing' | 'completed' | 'failed';
  summary: string;
  flagged: boolean;
  aiFindings?: string;
  radiologistReport?: string;
  uploadDate: Date;
  reportDate?: Date;
  processedAt?: Date;
  errorMessage?: string;
}

export interface NewScan {
  patientId: string;
  patientName: string;
  patientAge: number;
  patientGender: 'Male' | 'Female' | 'Other';
  file: File;
}

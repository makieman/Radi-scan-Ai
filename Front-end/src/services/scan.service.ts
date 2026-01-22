import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Scan, NewScan, ScanStatus } from './types';
import { environment } from '../environments/environment';

const MOCK_SCANS: Scan[] = [
  {
    id: 'scan-001',
    patientId: 'P09876',
    patientName: 'John D.',
    patientAge: 58,
    patientGender: 'Male',
    imageUrl: 'https://picsum.photos/seed/scan001/800/600',
    status: 'Pending',
    summary: 'Awaiting analysis',
    flagged: false,
    aiFindings: 'Suspicious opacity detected in the upper right lobe. Probability of active TB: 87%. Recommend further analysis.',
    uploadDate: new Date('2024-01-15T10:30:00Z'),
  },
  {
    id: 'scan-002',
    patientId: 'P01234',
    patientName: 'Maria S.',
    patientAge: 45,
    patientGender: 'Female',
    imageUrl: 'https://picsum.photos/seed/scan002/800/600',
    status: 'Completed',
    summary: 'No abnormalities detected',
    flagged: false,
    aiFindings: 'No significant abnormalities detected. Low probability of TB.',
    radiologistReport: 'The chest X-ray shows no acute cardiopulmonary abnormalities. Lungs are clear. No evidence of tuberculosis.',
    uploadDate: new Date('2024-01-14T14:00:00Z'),
    reportDate: new Date('2024-01-14T16:25:00Z'),
  },
  {
    id: 'scan-003',
    patientId: 'P05567',
    patientName: 'Robert K.',
    patientAge: 65,
    patientGender: 'Male',
    imageUrl: 'https://picsum.photos/seed/scan003/800/600',
    status: 'Pending',
    summary: 'Potential TB markers',
    flagged: true,
    aiFindings: 'AI analysis complete. Potential nodules found in the left lung apex. Moderate suspicion for TB (65%).',
    uploadDate: new Date('2024-01-14T09:15:00Z'),
  },
  {
    id: 'scan-004',
    patientId: 'P02299',
    patientName: 'Lisa M.',
    patientAge: 32,
    patientGender: 'Female',
    imageUrl: 'https://picsum.photos/seed/scan004/800/600',
    status: 'Completed',
    summary: 'Clear chest X-ray',
    flagged: false,
    aiFindings: 'No significant abnormalities detected.',
    radiologistReport: 'Lungs are clear. No evidence of active disease.',
    uploadDate: new Date('2024-01-13T11:00:00Z'),
    reportDate: new Date('2024-01-13T12:15:00Z'),
  },
];

@Injectable({ providedIn: 'root' })
export class ScanService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiBaseUrl;

  private scansSignal = signal<Scan[]>([]);
  scans = this.scansSignal.asReadonly();

  constructor() {
    this.loadScans();
  }

  private loadScans() {
    this.http.get<{ success: boolean, data: any[] }>(`${this.apiUrl}/scans`).subscribe({
      next: (response) => {
        if (response.success) {
          const mappedScans = response.data.map(s => this.mapBackendScan(s));
          this.scansSignal.set(mappedScans);
        }
      },
      error: (err) => console.error('Failed to load scans:', err)
    });
  }

  private mapBackendScan(backendScan: any): Scan {
    // Determine status mapping
    let status: ScanStatus = 'Pending';
    if (backendScan.status === 'completed') status = 'Completed';

    return {
      id: backendScan.id,
      patientId: backendScan.patientId,
      // For now, reuse some fields as we don't store Name/Age in backend yet (TODO)
      patientName: backendScan.patientName || `Patient ${backendScan.patientId}`,
      patientAge: backendScan.patientAge || 45,
      patientGender: backendScan.patientGender || 'Male',
      imageUrl: `${this.apiUrl}/scans/${backendScan.id}/file`,
      status: backendScan.status as ScanStatus, // Use backend status directly
      summary: backendScan.aiResult?.diagnosis || 'Awaiting analysis',
      flagged: backendScan.status === 'failed',
      aiFindings: backendScan.aiResult
        ? `${backendScan.aiResult.diagnosis}. Findings: ${backendScan.aiResult.findings?.join(', ')} (Confidence: ${Math.round(backendScan.aiResult.confidence * 100)}%)`
        : undefined,
      uploadDate: new Date(backendScan.createdAt),
      processedAt: backendScan.processedAt ? new Date(backendScan.processedAt) : undefined,
      errorMessage: backendScan.errorMessage
    };
  }

  getScanById(id: string) {
    return computed(() => this.scans().find(s => s.id === id));
  }

  addScan(newScanData: NewScan) {
    const formData = new FormData();
    formData.append('patientId', newScanData.patientId);
    formData.append('file', newScanData.file);

    this.http.post(`${this.apiUrl}/scans/upload`, formData).subscribe({
      next: (response: any) => {
        console.log('Upload successful', response);
        this.loadScans(); // Refresh list
      },
      error: (error) => {
        console.error('Upload failed', error);
      }
    });
  }

  updateReport(scanId: string, reportText: string, finalize: boolean) {
    // TODO: Implement backend update
    console.warn('Update report backend not implemented yet');

    this.scansSignal.update(scans =>
      scans.map(s => {
        if (s.id === scanId) {
          return {
            ...s,
            radiologistReport: reportText,
            status: finalize ? 'Completed' : s.status,
            reportDate: finalize ? new Date() : s.reportDate,
          };
        }
        return s;
      })
    );
  }
}

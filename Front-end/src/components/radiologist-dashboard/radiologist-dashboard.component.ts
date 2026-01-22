import { Component, ChangeDetectionStrategy, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ScanService } from '../../services/scan.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NewScan } from '../../services/types';

@Component({
  selector: 'app-radiologist-dashboard',
  templateUrl: './radiologist-dashboard.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
})
export class RadiologistDashboardComponent {
  scanService = inject(ScanService);
  private fb = inject(FormBuilder);

  isUploading = signal(false);
  isDragging = signal(false);

  allScans = this.scanService.scans;
  totalScans = computed(() => this.allScans().length);
  processingScans = computed(() => this.allScans().filter(s => s.status === 'Pending'));
  processingCount = computed(() => this.processingScans().length);

  uploadForm = this.fb.group({
    patientId: ['P12345', Validators.required],
    patientName: ['New Patient', Validators.required],
    patientAge: [45, [Validators.required, Validators.min(0)]],
    patientGender: ['Male', Validators.required],
    xrayFile: [null as File | null, Validators.required]
  });

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length) {
      this.uploadForm.patchValue({ xrayFile: input.files[0] });
      this.submitUpload();
    }
  }

  onFileDrop(event: DragEvent) {
    event.preventDefault();
    this.isDragging.set(false);
    if (event.dataTransfer?.files && event.dataTransfer.files.length > 0) {
      this.uploadForm.patchValue({ xrayFile: event.dataTransfer.files[0] });
      this.submitUpload();
      event.dataTransfer.clearData();
    }
  }

  submitUpload() {
    if (this.uploadForm.valid && this.uploadForm.value.xrayFile) {
      this.isUploading.set(true);
      const formData = this.uploadForm.value;
      const newScan: NewScan = {
        patientId: formData.patientId!,
        patientName: formData.patientName!,
        patientAge: formData.patientAge!,
        patientGender: formData.patientGender as 'Male' | 'Female' | 'Other',
        file: formData.xrayFile!,
      };

      this.scanService.addScan(newScan);
      this.isUploading.set(false);
      this.uploadForm.patchValue({ xrayFile: null });
    }
  }
}

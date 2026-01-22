import { Component, ChangeDetectionStrategy, inject, computed, signal } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ScanService } from '../../services/scan.service';
import { AuthService } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-scan-detail',
  templateUrl: './scan-detail.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
})
export class ScanDetailComponent {
  private route = inject(ActivatedRoute);
  private scanService = inject(ScanService);
  authService = inject(AuthService);
  location = inject(Location);

  scanId = this.route.snapshot.paramMap.get('id')!;
  scan = this.scanService.getScanById(this.scanId);
  currentUserRole = this.authService.currentUserRole;

  reportText = signal('');

  constructor() {
    this.reportText.set(this.scan()?.radiologistReport || '');
  }

  isRadiologist = computed(() => this.currentUserRole() === 'Radiologist');
  isDoctor = computed(() => this.currentUserRole() === 'Doctor');
  isReviewable = computed(() => this.scan()?.status === 'Pending' && !!this.scan()?.aiFindings);
  
  saveReport(finalize: boolean) {
    this.scanService.updateReport(this.scanId, this.reportText(), finalize);
    if(finalize) {
        // Maybe show a success toast in a real app
        this.goBack();
    }
  }

  goBack(): void {
    this.location.back();
  }
}

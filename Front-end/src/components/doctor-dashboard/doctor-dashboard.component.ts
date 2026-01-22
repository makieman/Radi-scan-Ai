import { Component, ChangeDetectionStrategy, inject, signal, computed } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ScanService } from '../../services/scan.service';
import { Scan } from '../../services/types';

type StatusFilter = 'All' | 'Pending' | 'Completed' | 'Flagged';

@Component({
  selector: 'app-doctor-dashboard',
  templateUrl: './doctor-dashboard.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [CommonModule, RouterModule, DatePipe],
})
export class DoctorDashboardComponent {
  scanService = inject(ScanService);
  searchTerm = signal('');
  activeFilter = signal<StatusFilter>('All');

  allScans = this.scanService.scans;

  totalReports = computed(() => this.allScans().length);
  pendingReview = computed(() => this.allScans().filter(s => s.status === 'Pending').length);
  completedReports = computed(() => this.allScans().filter(s => s.status === 'Completed').length);
  flagged = computed(() => this.allScans().filter(s => s.flagged).length);

  filteredReports = computed(() => {
    const term = this.searchTerm().toLowerCase();
    const filter = this.activeFilter();
    let scans = this.allScans();

    // Apply status filter
    if (filter === 'Pending') {
      scans = scans.filter(s => s.status === 'Pending');
    } else if (filter === 'Completed') {
      scans = scans.filter(s => s.status === 'Completed');
    } else if (filter === 'Flagged') {
      scans = scans.filter(s => s.flagged);
    }

    // Apply search term filter
    if (term) {
      scans = scans.filter(
        report =>
          report.patientName.toLowerCase().includes(term) ||
          report.patientId.toLowerCase().includes(term)
      );
    }
    
    return scans;
  });
  
  onSearch(event: Event) {
    const input = event.target as HTMLInputElement;
    this.searchTerm.set(input.value);
  }

  setFilter(filter: StatusFilter) {
    this.activeFilter.set(filter);
  }
}

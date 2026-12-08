
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StationsServiceTs } from '../stations.service.ts';
import { Station } from '../station.model.js';
import { Card } from '../../shared/card/card.js';
@Component({
  selector: 'app-station-detail',
  imports: [Card],
  templateUrl: './station-detail.html',
  styleUrl: './station-detail.scss',
})
export class StationDetail implements OnInit {

  constructor(
    private service: StationsServiceTs,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  id: number = 0;
  station!: Station;

  notfound: boolean = false;
  loading: boolean = true;
  error: string = '';
  deleteError: string = '';

  async ngOnInit(): Promise<void> {

    this.id = Number(this.route.snapshot.paramMap.get('id'));

    
    if (!Number.isInteger(this.id) || this.id <= 0) {
      this.notfound = true;
      this.loading = false;
      return;
    }

    try {
      this.station = await this.service.getById(this.id);

      if (!this.station) {
        this.notfound = true;
      }

    } catch {
      this.notfound = true;
    } finally {
      this.loading = false;
      this.cdr.markForCheck();
    }
  }

  editStation(): void {
  this.router.navigate(['/stations', this.id, 'edit']);
  }

  
  async deleteStation(): Promise<void> {

    try {

      if (!confirm(`Are you sure  ${this.station.name}?`)) {
        return;
      }

      this.deleteError = '';

      await this.service.delete(this.id);

      this.router.navigate(['/stations']);

    } catch {
      this.deleteError = 'Could not delete. Try again.';
      this.cdr.markForCheck();
    }
  }
}

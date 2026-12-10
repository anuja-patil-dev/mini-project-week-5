
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StationsServiceTs } from '../stations.service.ts';
import { Station } from '../station.model.js';
import { Card } from '../../shared/card/card.js';
import { Stationstore } from '../../station.store.js';
import { DatePipe } from '@angular/common';
import { DeleteDirectivity } from '../../shared/delete-directivity.js';

@Component({
  selector: 'app-station-detail',
  imports: [Card,DatePipe,DeleteDirectivity],
  templateUrl: './station-detail.html',
  styleUrl: './station-detail.scss',
})
export class StationDetail implements OnInit {

  constructor(
    private service: StationsServiceTs,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private store:Stationstore
  ) {}

  id: number = 0;
  station!: Station | undefined;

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
  try{
    this.loading=true
      this.station= this.store.getById(this.id)
     this.loading=false
    console.log(this.station)
  }
  catch{
    this.notfound=true
  }

   if(!this.station){
     try {
      this.station = await this.service.getById(this.id);

      if (!this.station) {
        this.notfound = true;
      }

    } catch {
      this.notfound = true;
    } finally {
      this.loading = false;
      
    }
   }
   this.cdr.markForCheck();
  }

  editStation(): void {
  this.router.navigate(['/stations', this.id, 'edit']);
  }

  
  async deleteStation() {

    try {

      // if (!confirm(`Are you sure  ${this.station?.name}?`)) {
      //   return;
      // }

      this.deleteError = '';

      await this.store.remove(this.id)

      this.router.navigate(['/stations']);

    } catch {
      this.deleteError = 'Could not delete. Try again.';
      this.cdr.markForCheck();
    }
  }
}

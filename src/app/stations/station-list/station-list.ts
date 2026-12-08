import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { HookLog } from '../hook-log/hook-log';
import { StationsServiceTs } from '../stations.service.ts';
import { Station } from '../station.model';
import { interval, Subject, takeUntil } from 'rxjs';
import { SummaryBar } from '../summary-bar/summary-bar';
import { TemeperaturePipeTsPipe } from '../temeperature.pipe.ts-pipe';
import { CommonModule } from '@angular/common';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  imports: [HookLog,SummaryBar,TemeperaturePipeTsPipe,CommonModule,FormsModule,ReactiveFormsModule,RouterLink],
  selector: 'app-station-list',
  styleUrl: './station-list.scss',
  templateUrl: './station-list.html',
})
export class StationList implements OnInit,OnDestroy {
  station:Station[]=[]
  loading:boolean=false
  error:string=''
  unit: 'C' | 'F' = 'C';
  private distroy$=new Subject<void>();
    search = new FormControl('', { nonNullable: true });
    filterdStations:Station[]=this.station;
  constructor(private service:StationsServiceTs,private cdr:ChangeDetectorRef){}
  ngOnInit(): void {
    this.load();
    interval(30000).pipe(
     takeUntil(this.distroy$)
    ).subscribe(()=>this.load())
    this.search.valueChanges
    .pipe(takeUntil(this.distroy$)).subscribe(()=>this.filter())
    this.cdr.markForCheck()
  }
  filter(){
    const term=this.search.value.trim().toLocaleLowerCase();
     this.filterdStations = this.station.filter(i => i.name.toLowerCase().includes(term));
  }
  ngOnDestroy(): void {
    this.distroy$.next()
    this.distroy$.complete()
  }
 switchUnit(unit: 'C' | 'F') {
  this.unit = unit;
}
  private async load():Promise<void>{
    this.loading=this.station.length === 0
    this.error=''
   try{
 this.station=await this.service.getAll()
 this.filter()
 this.loading=false
 this.cdr.markForCheck()
   }
   catch{
    this.loading=false
    this.error='server error'
   }
   finally{
    this.loading=false
   }
  }
}

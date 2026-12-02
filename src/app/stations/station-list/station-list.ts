import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { HookLog } from '../hook-log/hook-log';
import { StationsServiceTs } from '../stations.service.ts';
import { Station } from '../station.model';
import { interval, Subject, takeUntil } from 'rxjs';
import { SummaryBar } from '../summary-bar/summary-bar';

@Component({
  imports: [HookLog,SummaryBar],
  selector: 'app-station-list',
  styleUrl: './station-list.scss',
  templateUrl: './station-list.html',
})
export class StationList implements OnInit,OnDestroy {
  station:Station[]=[]
  loading:boolean=false
  error:string=''
  private distroy$=new Subject<void>();
  constructor(private service:StationsServiceTs,private cdr:ChangeDetectorRef){}
  ngOnInit(): void {
    this.load();
    interval(30000).pipe(
     takeUntil(this.distroy$)
    ).subscribe(()=>this.load())
  }
  ngOnDestroy(): void {
    this.distroy$.next()
    this.distroy$.complete()
  }
  private async load():Promise<void>{
    this.loading=this.station.length === 0
    this.error=''
   try{
 this.station=await this.service.getAll()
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

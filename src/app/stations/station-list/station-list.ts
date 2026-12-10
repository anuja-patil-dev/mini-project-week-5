import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { HookLog } from '../hook-log/hook-log';
import { StationsServiceTs } from '../stations.service.ts';
import { Station } from '../station.model';
import { catchError, combineLatest, debounceTime, distinctUntilChanged, interval, map, of, startWith, Subject, switchMap, takeUntil, tap } from 'rxjs';
import { SummaryBar } from '../summary-bar/summary-bar';
import { TemeperaturePipeTsPipe } from '../temeperature.pipe.ts-pipe';
import { CommonModule } from '@angular/common';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Stationstore } from '../../station.store';
import { rxResource, toSignal, takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  imports: [SummaryBar,TemeperaturePipeTsPipe,CommonModule,FormsModule,ReactiveFormsModule,RouterLink],
  selector: 'app-station-list',
  styleUrl: './station-list.scss',
  templateUrl: './station-list.html',
})
export class StationList implements OnInit,OnDestroy {
  station:Station[]=[]
  loading:boolean=false
  searching:boolean=false
  results:Station[]=[]
  error:string=''
  unit: 'C' | 'F' = 'C';
  private distroy$=new Subject<void>();
    search = new FormControl('', { nonNullable: true });
    type=new FormControl('all',{nonNullable:true})
    
  constructor(private service:StationsServiceTs,private store:Stationstore, private cdr:ChangeDetectorRef){
     interval(30000).pipe(takeUntilDestroyed()).subscribe(()=>this.stations.reload())
  }
 // week 6 day 3
 
  term =toSignal(
    this.search.valueChanges.pipe(
   
    map(text => text.trim()),
    debounceTime(150),
    distinctUntilChanged()
  ),
  {initialValue:''}
  )
   types=toSignal(
     this.type.valueChanges.pipe(
    
    distinctUntilChanged()
  ),
  {initialValue:this.type.value}
  )
   stations=rxResource(
  {
    params:()=>({term:this.term(),type:this.types()}),
    stream:({params})=>this.service.search(params.term,params.type)
  }
 )


ngOnInit(): void {
 // week 6 day -1
  // const term$ = this.search.valueChanges.pipe(
  //   startWith(this.search.value),
  //   map(text => text.trim()),
  //   debounceTime(150),
  //   distinctUntilChanged()
  // );

  // const type$ = this.type.valueChanges.pipe(
  //   startWith(this.type.value),
  //   distinctUntilChanged()
  // );
  
 

  // const refresh$ = interval(30000).pipe(
  //   startWith(0)
  // );

  // combineLatest([term$, type$, refresh$]).pipe(

  //   tap(() => {
  //     this.searching = true;
  //     this.error = '';
  //   }),

  //   switchMap(([term, type]) =>
  //     this.service.search$(term, type).pipe(

  //       catchError(() => {
  //         this.error = 'Search failed. Is the server running?';
  //         return of([] as Station[]);
  //       })

  //     )
  //   ),

  //   takeUntil(this.distroy$)

  // ).subscribe(items => {

  //   this.results = items;
  //   this.station=items;
  //   this.searching = false;
  //   this.cdr.markForCheck();

  // });

  // this.load();
}

 
  ngOnDestroy(): void {
    this.distroy$.next()
    this.distroy$.complete()
  }
 switchUnit(unit: 'C' | 'F') {
  this.store.setUnit(unit);
}
//   private async load():Promise<void>{
//     this.loading=this.station.length === 0
//     this.error=''
//    try{
//  this.station=await this.service.getAll()
 
//  this.loading=false
//  this.cdr.markForCheck()
//    }
//    catch{
//     this.loading=false
//     this.error='server error'
//    }
//    finally{
//     this.loading=false
//    }
//   }
}

import { ChangeDetectorRef, computed, Injectable, signal } from '@angular/core';
import { Station } from './stations/station.model';
import { StationsServiceTs } from './stations/stations.service.ts';
import { rxResource } from '@angular/core/rxjs-interop';
import { from } from 'rxjs';
@Injectable({ providedIn: 'root' })
export class Stationstore{

    station=rxResource({
        stream:()=>from(this.StationService.getAll()),
        defaultValue:[] as Station[]
    })

    // week 6 day 2
//  private readonly _stations=signal<Station[]>([])
//  private readonly _loading=signal(false)
//  private readonly _error=signal('')
 private readonly _unit=signal<'C' | 'F'>('C');
 private loaded:boolean=false;

 // week 6 day 2
//  readonly stations=this._stations.asReadonly();
//  readonly loading=this._loading.asReadonly();
//  readonly error=this._error.asReadonly();
//  readonly unit=this._unit.asReadonly();

readonly stations=this.station.value.asReadonly();
 readonly loading=this.station.isLoading;
 readonly error=this.station.error;
 readonly unit=this._unit.asReadonly();
 constructor(private StationService:StationsServiceTs){}

 // week 6
//  async load():Promise<void>{
//  if(this.loaded){
//     return
//  }
//  this._loading.set(true)
//  this._error.set('')
//  try{
//     this._stations.set(await this.StationService.getAll())
//     this.loaded=true
   
    
//  }
//  catch{
//     this._loading.set(false);
//     this._error.set('server error')
//  }
//  finally{
//     this._loading.set(false)
//  }
//  }

getById(id:number):Station | undefined{
    return this.station.value().find(value=>value.id === id)
   
}

// async create(data:Station):Promise<void>{
//     const created=await this.StationService.create(data);
//     this._stations.update(list=>[...list,created])
// }
async create(data:Station):Promise<void>{
    const created=await this.StationService.create(data);
    this.station.update(list=>[...list,created])
}

// async update(data:Station):Promise<void>{
//     const updated=await this.StationService.update(data);
//     this._stations.update(list=>list.map(i=>i.id === updated.id ? updated :i))
// }
async update(data:Station):Promise<void>{
    const updated=await this.StationService.update(data);
    this.station.update(list=>list.map(i=>i.id === updated.id ? updated :i))
}
// async remove(id:number):Promise<void>{
//     const removed=await this.StationService.delete(id)
//     this._stations.update(list=>list.filter(i=>i.id !== id))
// }
async remove(id:number):Promise<void>{
    const removed=await this.StationService.delete(id)
    this.station.update(list=>list.filter(i=>i.id !== id))
}
async setUnit(unit:'C' | 'F'){
    this._unit.set(unit)
}
 
}
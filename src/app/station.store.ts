import { computed, Injectable, signal } from '@angular/core';
import { Station } from './stations/station.model';
import { StationsServiceTs } from './stations/stations.service.ts';
@Injectable({ providedIn: 'root' })
export class Stationstore{
 private readonly _stations=signal<Station[]>([])
 private readonly _loading=signal(false)
 private readonly _error=signal('')
 private readonly _unit=signal<'C' | 'F'>('C');
 private loaded:boolean=false;

 
 readonly stations=this._stations.asReadonly();
 readonly loading=this._loading.asReadonly();
 readonly error=this._error.asReadonly();
 readonly unit=this._unit.asReadonly();

 constructor(private StationService:StationsServiceTs){}

 async load():Promise<void>{
 if(this.loaded){
    return
 }
 this._loading.set(true)
 this._error.set('')
 try{
    this._stations.set(await this.StationService.getAll())
    this.loaded=true
    
 }
 catch{
    this._loading.set(false);
    this._error.set('server error')
 }
 finally{
    this._loading.set(false)
 }
 }

getById(id:number):Station | undefined{
    return this._stations().find(value=>value.id === id)
}

async create(data:Station):Promise<void>{
    const created=await this.StationService.create(data);
    this._stations.update(list=>[...list,created])
}

async update(data:Station):Promise<void>{
    const updated=await this.StationService.update(data);
    this._stations.update(list=>list.map(i=>i.id === updated.id ? updated :i))
}
async remove(id:number):Promise<void>{
    const removed=await this.StationService.delete(id)
    this._stations.update(list=>list.filter(i=>i.id !== id))
}
async setUnit(unit:'C' | 'F'){
    this._unit.set(unit)
}
 
}
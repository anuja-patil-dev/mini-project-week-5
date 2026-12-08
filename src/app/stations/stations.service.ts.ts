import { Injectable, Service } from '@angular/core';
import { Station } from './station.model';
import { firstValueFrom } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({providedIn:'root'})
export class StationsServiceTs {
    constructor(private http:HttpClient){}
    api='http://localhost:3000/stations'

    getAll():Promise<Station[]>{
        return firstValueFrom(this.http.get<Station[]>(this.api))
    }
    getById(id:number):Promise<Station>{
        return firstValueFrom(this.http.get<Station>(`${this.api}/${id}`))
    }
   create(station: Omit<Station, 'id'>): Promise<Station> {
  return firstValueFrom(
    this.http.post<Station>(this.api, station)
  );
}
    update(station:Station):Promise<Station>{
        return firstValueFrom(this.http.put<Station>(`${this.api}/${station.id}`,station))
    }
    delete(id:number):Promise<Station>{
        return firstValueFrom(this.http.delete<Station>(`${this.api}/${id}`))
    }
}

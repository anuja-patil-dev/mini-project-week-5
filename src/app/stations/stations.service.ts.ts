import { Injectable, Service } from '@angular/core';
import { Station } from './station.model';
import { firstValueFrom, Observable } from 'rxjs';
import { HttpClient, HttpParams } from '@angular/common/http';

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


    // week 6 day 1
//     search$(name:string,type:string):Observable<Station[]>{
//         let params=new HttpParams()
//         if(name){
//             params=params.set('name_like',name)
//         }
//          if (type && type !== 'all') {
//     params = params.set('type', type);
//   }
//         return this.http.get<Station[]>(this.api,{params})
//     }


// week 6 day 3
search(name:string,type:string):Observable<Station[]>{
        let params=new HttpParams()
        if(name){
            params=params.set('name_like',name)
        }
         if (type && type !== 'all') {
    params = params.set('type', type);
  }
        return this.http.get<Station[]>(this.api,{params})
    }
}

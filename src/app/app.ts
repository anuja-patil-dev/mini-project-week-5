import { Component, computed, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Stationstore } from './station.store';
import { Station } from './stations/station.model';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App implements OnInit {
 
  station:Station[]=[]
 constructor(private store:Stationstore){}
 async ngOnInit():Promise<void>{
     this.store.station.reload()
    
  }
  count=computed(()=>this.store.stations().length)
}

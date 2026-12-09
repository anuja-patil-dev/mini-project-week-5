import { Component, computed, Input, input, OnChanges, SimpleChanges } from '@angular/core';
import { Station } from '../station.model';
import { CommonModule } from '@angular/common';
import { Stationstore } from '../../station.store';


@Component({
  imports: [CommonModule],
  selector: 'app-summary-bar',
  styleUrl: './summary-bar.scss',
  templateUrl: './summary-bar.html',
})
export class SummaryBar{
  // @Input() station:Station[]=[]
  // totalActive:number=0
  // total:number=0
  // ngOnChanges(changes: SimpleChanges): void {
  //   this.totalActive=this.station.filter(i=>i.active).length
  //   this.total=this.station.length
  // }

  constructor(private store:Stationstore){}
  totalActive=computed(()=>this.store.stations().filter(i=>i.active).length)
  total=computed(()=>this.store.stations().length)
}

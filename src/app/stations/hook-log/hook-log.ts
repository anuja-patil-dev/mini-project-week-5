import { Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-hook-log',
  styleUrl: './hook-log.scss',
  templateUrl: './hook-log.html',
})
export class HookLog implements OnInit,OnDestroy {
  ngOnInit(): void {
      console.log('ng onInit')
  }
  ngOnDestroy(): void {
      console.log('ng on destroy')
  }
}

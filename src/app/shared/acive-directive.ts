import { Directive, ElementRef, HostBinding, HostListener, Input, input, OnChanges, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appAciveDirective]',
})
export class AciveDirective implements OnChanges {
  constructor(private element:ElementRef<HTMLElement>){}
  @Input('appAciveDirective') isActive=false;
  @HostBinding('class') classes=''
  ngOnChanges(changes: SimpleChanges): void {
   this.classes= this.isActive ? 'badge text-bg-success' : 'badge text-bg-danger'
  }
}

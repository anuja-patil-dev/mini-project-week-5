import { AfterViewInit, Directive, ElementRef } from '@angular/core';

@Directive({
  selector: '[appAutofocus]',
})
export class Autofocus implements AfterViewInit {
 constructor(private element:ElementRef<HTMLElement>){}
 ngAfterViewInit(): void {
   this.element.nativeElement.focus()
 }
}

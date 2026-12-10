import {
  Directive,
  HostListener,
  Input,
  Output,
  EventEmitter
} from '@angular/core';

@Directive({
  selector: '[appConfirm]',
  standalone: true
})
export class DeleteDirectivity {

  @Input() appConfirm = 'Are you sure?';

  @Output() confirmed = new EventEmitter<void>();

  @HostListener('click', ['$event'])
  onClick(event: MouseEvent) {

    event.preventDefault();

    const result = confirm(this.appConfirm);

    if (result) {
      this.confirmed.emit();
    }

  }
}
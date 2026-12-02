import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'temeperaturePipeTs',
})
export class TemeperaturePipeTsPipe implements PipeTransform {
  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }
}

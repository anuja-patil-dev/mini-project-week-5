import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'temeperaturePipe',
})
export class TemeperaturePipeTsPipe implements PipeTransform {
  transform(
    value: number | null,
    unit: 'C' | 'F' = 'C'
  ): string {
   console.log('pipe')
    if (value == null) {
      return '–';
    }

    if (unit === 'F') {
      const fahrenheit = (value * 9 / 5) + 32;
      return `${fahrenheit.toFixed(1)} °F`;
    }

    return `${value.toFixed(1)}°C`;
  }
}

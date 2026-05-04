import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'credit',
})
export class CreditPipe implements PipeTransform {
  transform(value: string): string {
    let v = value.slice(0, 4) + '-'+
    value.slice(4, 8) + ' - ' + 
    value.slice(8, 12) + ' - ' + 
    value.slice(12, 16);
    return v;
  }
}

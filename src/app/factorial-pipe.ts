import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'factorial'
})
export class FactorialPipe implements PipeTransform {

  // transform(value: unknown, ...args: unknown[]): unknown {
  //   return null;
  // }
  transform(value: number): number {

    let fact:number = 1;
    for(let i=1;i<=value;i++){
      fact *= i;
    }
    return fact;
  }

}

import { Directive, ElementRef, Input, OnChanges, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appChange]',
})


export class Change implements OnChanges {
  @Input() changes:string=""
  constructor(public ele:ElementRef) {}





  ngOnChanges(): void {
    this.ele.nativeElement.style.color=this.changes
  }
}

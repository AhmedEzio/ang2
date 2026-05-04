import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
})
export class Highlight {
  constructor( private ele:ElementRef) {
     this.ele.nativeElement.style.borderRadius = '20px';
     this.ele.nativeElement.style.boxShadow = '0 4px 8px gray';
    this.ele.nativeElement.style.transition = '0.3s';
  
  }

@HostListener ("mouseover") over(){
  
    this.ele.nativeElement.style.boxShadow = "0 8px 20px ";
  }


  @HostListener('mouseout') out() {
    this.ele.nativeElement.style.boxShadow = "0 4px 8px ";
  }


  
}


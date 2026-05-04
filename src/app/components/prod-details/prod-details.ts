import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute,Router } from '@angular/router';
import { StaticProd } from '../../services/static-prod';
import { Iproduct } from '../../models/iproduct';
import { Location } from '@angular/common';
import { ProuctsDynamc } from '../../services/proucts-dynamc';
@Component({
  selector: 'app-prod-details',
  imports: [],
  templateUrl: './prod-details.html',
  styleUrl: './prod-details.css',
})
export class ProdDetails {
   
   currentId:number=0
   
   productData:Iproduct|undefined |null={} as Iproduct

    currenIndex:number=0
     
      arrid:number[]=[]
   constructor(private active:ActivatedRoute,
    private StaticProd:StaticProd,
    private locate:Location,
    private router:Router,
   private  _ProuctsDynamc:ProuctsDynamc,
   private _ChangeDetectorRef:ChangeDetectorRef
   ){



  this.active.params.subscribe((x)=>{
this.currentId = Number(x['idUrl']);
// this.productData=this.StaticProd.getProdById(this.currentId)
      
    this._ProuctsDynamc.getprodById(this.currentId).subscribe((data)=>{
      this.productData=data
      this._ChangeDetectorRef.detectChanges()
    })
  })
   
  

  this.arrid=this.StaticProd.getAllIds()
   
   }


   goPrev(){

this.currenIndex=this.arrid.indexOf(this.currentId)



this.router.navigate(['/order/',this.arrid[--this.currenIndex]])


}

   goNext(){

this.currenIndex=this.arrid.indexOf(this.currentId)



this.router.navigate(['/order/',this.arrid[++this.currenIndex]])
}

 goBack(){
this.locate.back()
 }

}

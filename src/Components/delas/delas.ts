import { Component } from '@angular/core';
import { Observable, Subscription } from 'rxjs';

@Component({
  selector: 'app-delas',
  imports: [],
  templateUrl: './delas.html',
  styleUrl: './delas.scss',
})
export class Delas {
  //  track 
  //  the Subscription status of obsevable value
  private mySubcription:Subscription |null =null;
  private ab=new Observable((subcription)=>{
      subcription.next(1);
      subcription.next(11);
      subcription.next(111);
      setTimeout(()=>{
        subcription.next(1111);
        subcription.complete();
      },1000)

  })
  getValue(){
    this.mySubcription=this.ab.subscribe((data)=>{
      console.log(data)
    })

  }
  unsub(){
    //check if subscription is tru eof fasle
    if(this.mySubcription){
      this.mySubcription.unsubscribe();
      console.log("unsu")
    }
    
  }
  //Obervable as a function

  private fun=new  Observable((sub)=>{
    alert("Observabel Function Invoke ");
    sub.next("Emmited a Value to be return form here ")
  })
  CallForOberFun(){
      this.fun.subscribe((value)=>{
        console.log(value)
      })
  }

}

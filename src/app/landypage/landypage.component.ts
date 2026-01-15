import { Component } from '@angular/core';
import { Profile } from './profile.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landypage',
  templateUrl: './landypage.component.html',
  styleUrl: './landypage.component.scss'
})
export class LandypageComponent {

profile:Profile | undefined

constructor(private router:Router){}

navegar(){
  this.router.navigate(['/paginas/galeria'])
}

logarGoogle(){

}

isLoggedIn(): boolean{
  return !!this.profile;
}

}

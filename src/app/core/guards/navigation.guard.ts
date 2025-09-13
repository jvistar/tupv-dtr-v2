import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { OfficeDetail } from '../interfaces/office-detail';
import { HashItService } from '../services/hash-it.service';
import { LoginService } from '../services/login.service';

@Injectable({
  providedIn: 'root'
})
export class NavigationGuard implements CanActivate {

  constructor(private loginSvc: LoginService, private router: Router, private hashItSvc: HashItService) {

  }

  canActivate() {
    if (this.loginSvc.isLoggedIn()) {
        const l = localStorage.getItem('token');
        const token = JSON.parse(this.hashItSvc.decodeBase64(l));

        console.log(token);

        return true;
    }

    return false;
  }
  
  isAuthorized(): boolean {
    const office: OfficeDetail = JSON.parse(localStorage.getItem('office'));

    if (office && office.code == 'HRMO') {
      return true;
    } 

    return false;
  }
}

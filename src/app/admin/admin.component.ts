import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { HashItService } from '../core/services/hash-it.service';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss']
})
export class AdminComponent implements OnInit {
  log: any;

  assets = environment.assets;

  constructor(private hashItSvc: HashItService, private router: Router) { }

  ngOnInit(): void {
    if (localStorage.getItem('token')) {
      const l = localStorage.getItem('token');
      this.log = JSON.parse(this.hashItSvc.decodeBase64(l));
    }
  }

  logout() {
    if (localStorage.getItem('token')) {
      localStorage.removeItem('token');
      this.router.navigate(['login']);
    }
  }

}

import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HashItService } from './core/services/hash-it.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  open: any;
  log: any;

  constructor(private router: Router, private hashItSvc: HashItService) {
    if (localStorage.getItem('window')) {
      const o = localStorage.getItem('window');
      this.open = this.hashItSvc.decodeBase64(o);
      //this.open = localStorage.getItem('window');
    }

    if (localStorage.getItem('token')) {
      const l = localStorage.getItem('token');
      this.log = JSON.parse(this.hashItSvc.decodeBase64(l));
      //this.log = JSON.parse(localStorage.getItem('token'));
    }
    
    

    if (this.open == 1 && this.log) {
      this.router.navigate(['daily-time-record']);
    } else if (this.log) {
      this.router.navigate(['admin']);
    } else {
      this.router.navigate(['login']);
    }
  }

  ngOnInit(): void {
    
  }
}

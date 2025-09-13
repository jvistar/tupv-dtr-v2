import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class HashItService {

  constructor() { }

  encodeBase64(value: string) {
    return btoa(encodeURIComponent(value).replace(/%([0-9A-F]{2})/g, function(match, p1) {
      return String.fromCharCode(parseInt('0x' + p1, 16));
    }));
  }

  decodeBase64(value: string) {
    return decodeURIComponent(Array.prototype.map.call(atob(value), function(c) {
      return '%' + c.charCodeAt(0).toString(16);
    }).join(''));
  }
}

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
    providedIn : 'root'
})
export class AddressService {
  constructor(private http: HttpClient) {}

  getLatestAddress() {
    return this.http.get<any>(`${environment.API_URL}/address/latest`);
  }

  saveAddress(data : any) {
    return this.http.post(`${environment.API_URL}/address`, data)
  }
}

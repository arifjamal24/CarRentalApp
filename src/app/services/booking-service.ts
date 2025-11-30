import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { bookingModel } from '../model/bookingDetail';

@Injectable({
  providedIn: 'root',
})
export class BookingService {
  constructor (private http:HttpClient){}

  apiurl: string = "https://freeapi.miniprojectideas.com/api/CarRentalApp";

  getAllBookings(){
    return this.http.get(this.apiurl+"/geAllBookings");
  }

  getAllCars(){
    return this.http.get(this.apiurl+"/GetCars");
  }

  saveBooking(obj: bookingModel){
    return this.http.post(this.apiurl+"/CreateNewBooking", obj)
  }
}

import { Component, inject, OnInit } from '@angular/core';
import { BookingService } from '../../services/booking-service';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CarModel } from '../../model/car';
import { bookingModel } from '../../model/bookingDetail';
import { APIResponse } from '../../model/carBook';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-booking',
  imports: [ReactiveFormsModule,DatePipe],
  templateUrl: './booking.html',
  styleUrl: './booking.css',
})
export class Booking implements OnInit {
  bookingSrv: any = inject(BookingService);
  carList: CarModel[] = [];
  bookingList: bookingModel[] = [];

  // Reactive Form
  bookingForm: FormGroup = new FormGroup({
    customerName : new FormControl(""),
    customerCity : new FormControl(""),
    mobileNo : new FormControl(""),
    email : new FormControl(""),
    bookingId : new FormControl(0),
    carId : new FormControl(""),
    bookingDate : new FormControl(""),
    discount : new FormControl(""),
    totalBillAmount : new FormControl("")
  });

  ngOnInit(): void {
    this.getCarList();
    this.getBookings();
  }

  getCarList(){
    this.bookingSrv.getAllCars().subscribe((res: any) => {
      this.carList = res.data;
    });
  }

    getBookings(){
    this.bookingSrv.getAllBookings().subscribe((res: any) => {
      this.bookingList = res.data;
    });
  }

  onSave(){
   const formValue = this.bookingForm.value;
   this.bookingSrv.saveBooking(formValue).subscribe((res:APIResponse)=>{
    if(res.result){
      alert("Booking saved successfully!")
      this.getBookings();
    } else{
      alert(res.message)
    }
   });
  }
}

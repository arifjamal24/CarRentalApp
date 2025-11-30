import { Component, inject, OnInit } from '@angular/core';
import { APIResponse, CarModel } from '../../model/car';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-vehicles',
  imports: [FormsModule],
  templateUrl: './vehicles.html',
  styleUrl: './vehicles.css',
})
export class Vehicles implements OnInit {
  carList: CarModel[] = [];
  newCarObj: CarModel;
  http = inject(HttpClient)
  constructor() {
    this.newCarObj = new CarModel();
  }

  ngOnInit(): void {
    this.getAllCars();
  }

  getAllCars() {
    this.http.get<APIResponse>("https://freeapi.miniprojectideas.com/api/CarRentalApp/GetCars")
      .subscribe((res: APIResponse) => {
        this.carList = res.data;
      })
  }

  onSaveCar() {
    this.http.post<APIResponse>("https://freeapi.miniprojectideas.com/api/CarRentalApp/CreateNewCar", this.newCarObj)
      .subscribe((res: APIResponse) => {
        if (res.result) {
          alert("Vehicle created successfully")
          this.getAllCars();
        } else[
          alert(res.message)
        ]
      });
  }

  onEdit(data: CarModel) {
    this.newCarObj = data;
  }

  onEditCar() {
    this.http.put<APIResponse>("https://freeapi.miniprojectideas.com/api/CarRentalApp/UpdateCar", this.newCarObj)
      .subscribe((res: APIResponse) => {
        if (res.result) {
          alert("Vehicle updated successfully")
          this.getAllCars();
        } else[
          alert(res.message)
        ]
      });
  }

  onDeleteCarById(id:number) {
    this.http.delete<APIResponse>("https://freeapi.miniprojectideas.com/api/CarRentalApp/DeleteCarbyCarId?carid="+id)
      .subscribe((res: APIResponse) => {
        if (res.result) {
          alert("Vehicle Deleted successfully")
          this.getAllCars();
        } else[
          alert(res.message)
        ]
      });
  }
}

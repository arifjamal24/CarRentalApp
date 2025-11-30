export class bookingModel {
    bookingId: number;
    bookingDate: any;
    discount: number;
    totalBillAmount: number;
    customerName: string;
    mobileNo: number;
    brand: string;
    model: string;


    constructor() {
        this.bookingId = 0;
        this.bookingDate = '';
        this.discount = 0;
        this.totalBillAmount = 0;
        this.customerName = '';
        this.mobileNo = 0;
        this.brand = '';
        this.model = '';
    }
}

export interface APIResponse {
    message: string;
    result: true;
    data: string;
}
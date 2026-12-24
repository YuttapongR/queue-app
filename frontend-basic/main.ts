const name_booker: string = "Huss"
const queue: number = 9
const Room_booking_status: boolean = false

{
    const availableSlot: string = "10:00";
    console.log(availableSlot);
}

function createBookingNotice(date:string){
    return function() {
    console.log(date)
    };

}

const notice = createBookingNotice("2026-12-24");
notice();

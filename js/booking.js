import {store} from "./storage.js";
export const money=n=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(Number(n)||0);
export function createBooking(trip,form){
 const bookings=store.getBookings(),count=Number(form.travelers);
 if(!count||count<1||count>trip.seats-trip.booked)throw new Error("Please choose a valid number of available seats.");
 const booking={id:"BK"+Date.now().toString().slice(-7),tripId:trip.id,name:form.name.trim(),phone:form.phone.trim(),email:form.email.trim(),travelers:count,total:count*trip.price,date:new Date().toISOString().slice(0,10),payment:"Demo pending",status:"Pending payment"};
 store.setBookings([booking,...bookings]);
 trip.booked+=count;store.setTrips(store.getTrips().map(t=>t.id===trip.id?trip:t));
 return booking;
}

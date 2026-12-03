import {demoTrips,demoBookings} from "./data.js";
const read=(key,fallback)=>{try{const x=JSON.parse(localStorage.getItem(key));return x??fallback}catch{return fallback}};
export const store={
 getTrips:()=>read("tf_trips",demoTrips),
 setTrips:v=>localStorage.setItem("tf_trips",JSON.stringify(v)),
 getBookings:()=>read("tf_bookings",demoBookings),
 setBookings:v=>localStorage.setItem("tf_bookings",JSON.stringify(v)),
 getProfile:()=>read("tf_profile",{name:"Alex Traveler",email:"alex@example.com",phone:"+91 98765 43210",organization:"Wander Kerala"}),
 setProfile:v=>localStorage.setItem("tf_profile",JSON.stringify(v)),
 getTheme:()=>localStorage.getItem("tf_theme")||"light",
 setTheme:v=>localStorage.setItem("tf_theme",v)
};
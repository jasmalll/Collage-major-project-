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
// Demo-only account registry. Real authorization requires a trusted backend.
export const demoUsers=[
 {id:"U001",name:"Alex Traveler",email:"user@gmail.com",phone:"+91 98765 43210",role:"traveler",status:"Active"},
 {id:"U002",name:"Wander Kerala",email:"organiser@gmail.com",phone:"+91 98765 43211",role:"organizer",organization:"Wander Kerala",status:"Active"},
 {id:"U003",name:"TripFlow Admin",email:"admin@gmail.com",phone:"",role:"admin",status:"Active"}
];
export const authStore={getUsers:()=>read("tf_users",demoUsers),setUsers:v=>localStorage.setItem("tf_users",JSON.stringify(v)),getSession:()=>read("tf_session",null)||(()=>{try{return JSON.parse(sessionStorage.getItem("tf_session")||"null")}catch{return null}})(),setSession:(v,remember=true)=>{localStorage.removeItem("tf_session");sessionStorage.removeItem("tf_session");(remember?localStorage:sessionStorage).setItem("tf_session",JSON.stringify(v))},clearSession:()=>{localStorage.removeItem("tf_session");sessionStorage.removeItem("tf_session")},getActivity:()=>read("tf_activity",[]),addActivity:v=>localStorage.setItem("tf_activity",JSON.stringify([v,...read("tf_activity",[])].slice(0,80)))};

// Demo-only account registry. Real authorization requires a trusted backend.
export const demoUsers=[
 {id:"U001",name:"Alex Traveler",email:"user@gmail.com",phone:"+91 98765 43210",role:"traveler",status:"Active"},
 {id:"U002",name:"Wander Kerala",email:"organiser@gmail.com",phone:"+91 98765 43211",role:"organizer",organization:"Wander Kerala",status:"Active"},
 {id:"U003",name:"TripFlow Admin",email:"admin@gmail.com",phone:"",role:"admin",status:"Active"}
];
export const authStore={getUsers:()=>read("tf_users",demoUsers),setUsers:v=>localStorage.setItem("tf_users",JSON.stringify(v)),getSession:()=>read("tf_session",null)||(()=>{try{return JSON.parse(sessionStorage.getItem("tf_session")||"null")}catch{return null}})(),setSession:(v,remember=true)=>{localStorage.removeItem("tf_session");sessionStorage.removeItem("tf_session");(remember?localStorage:sessionStorage).setItem("tf_session",JSON.stringify(v))},clearSession:()=>{localStorage.removeItem("tf_session");sessionStorage.removeItem("tf_session")},getActivity:()=>read("tf_activity",[]),addActivity:v=>localStorage.setItem("tf_activity",JSON.stringify([v,...read("tf_activity",[])].slice(0,80)))};

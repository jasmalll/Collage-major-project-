import {store} from "./storage.js";
import {homePage,explorePage,renderExploreFilters,bookingsPage,profilePage,filterBookings} from "./traveler.js";
import {dashboardPage,myTripsPage,organizerBookingsPage,historyPage,organizerProfilePage} from "./organizer.js";
import {money,createBooking} from "./booking.js";
let role="traveler",page="home",activeTrip=null,paymentBooking=null;
const app=document.querySelector("#app"),modalRoot=document.querySelector("#modalRoot");
const travelerNav=[["home","⌂","Home"],["explore","⌕","Explore"],["bookings","▤","Bookings"],["profile","◉","Profile"]];
const organizerNav=[["dashboard","▦","Dashboard"],["mytrips","✈","My Trips"],["bookings","▤","Bookings"],["profile","◉","Profile"]];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function toast(msg,error=false){const el=document.createElement("div");el.className="toast"+(error?" error":"");el.textContent=msg;document.querySelector("#toastRegion").append(el);setTimeout(()=>el.remove(),2800)}
function nav(){const items=role==="traveler"?travelerNav:organizerNav;document.querySelector("#bottomNav").innerHTML=items.map(([p,i,l])=>`<button class="nav-item ${page===p?"active":""}" data-page="${p}"><span class="nav-icon">${i}</span>${l}</button>`).join("")}
function render(){
 nav();document.querySelector("#roleSwitch").value=role;
 if(role==="traveler"){app.innerHTML=({home:homePage,explore:explorePage,bookings:bookingsPage,profile:profilePage}[page]||homePage)()}
 else{app.innerHTML=({dashboard:dashboardPage,mytrips:myTripsPage,bookings:organizerBookingsPage,profile:organizerProfilePage,history:historyPage}[page]||dashboardPage)()}
 app.focus({preventScroll:true});
}
function go(p){page=p;render();window.scrollTo({top:0,behavior:"smooth"})}
function modal(title,content,wide=false){modalRoot.innerHTML=`<div class="modal-backdrop" data-close><section class="modal ${wide?"wide":""}" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="modal-head"><h2>${title}</h2><button class="close-btn" data-close aria-label="Close">×</button></div>${content}</section></div>`}
function closeModal(){modalRoot.innerHTML=""}
function tripDetails(id){const t=store.getTrips().find(x=>x.id===id);if(!t)return;activeTrip=t;modal(t.title,`<img class="detail-image" src="${t.image}" alt="${esc(t.title)}" onerror="this.src='https://placehold.co/900x500/e8f2ec/174c3b?text=TripFlow'"><div class="row between"><div><div class="eyebrow">${esc(t.category)} · ${esc(t.destination)}</div><h2 style="font:800 23px Manrope;margin:0">${esc(t.title)}</h2></div><div class="price">${money(t.price)}<small>/ person</small></div></div><p class="subtext">${esc(t.description)}</p><div class="detail-stats"><div class="detail-stat"><b>${t.duration} days</b><small>Duration</small></div><div class="detail-stat"><b>${t.startDate}</b><small>Start date</small></div><div class="detail-stat"><b>${Math.max(0,t.seats-t.booked)}</b><small>Seats left</small></div></div><div class="panel"><b>What's included</b><p class="muted">${esc(t.included)}</p><b>Not included</b><p class="muted">${esc(t.excluded)}</p><b>Meeting point</b><p class="muted">${esc(t.meeting)}</p><b>Organizer</b><p class="muted">${esc(t.organizer)} · ${esc(t.contact)}</p></div>${role==="traveler"?`<button class="btn btn-primary btn-block mt" data-action="book" data-id="${t.id}">Select trip · Book now</button>`:""}`,true)}
function bookingForm(t){const max=Math.max(0,t.seats-t.booked);modal("Complete your booking",`<form id="bookingForm"><div class="booking-summary"><b>${esc(t.title)}</b><div class="summary-line"><span>${esc(t.startDate)} · ${t.duration} days</span><b>${money(t.price)} / person</b></div><div class="form-field"><label for="travelerCount">Number of travelers (max ${max})</label><input id="travelerCount" name="travelers" type="number" min="1" max="${max}" value="1" required></div><div class="summary-line total"><span>Total amount</span><strong id="bookingTotal">${money(t.price)}</strong></div></div><div class="form-grid"><div class="form-field"><label>Customer name</label><input name="name" required placeholder="Your full name"></div><div class="form-field"><label>Phone number</label><input name="phone" required pattern="[0-9+() -]{8,18}" placeholder="+91 98765 43210"></div><div class="form-field full"><label>Email address</label><input name="email" type="email" required placeholder="you@example.com"></div></div><p class="muted">Demo booking only. Your details stay in this browser.</p><button class="btn btn-primary btn-block mt" ${max<1?"disabled":""}>Continue to payment · <span id="continueTotal">${money(t.price)}</span></button></form>`);const count=document.querySelector("#travelerCount");count?.addEventListener("input",()=>{const n=Math.max(1,Math.min(max,Number(count.value)||1));document.querySelector("#bookingTotal").textContent=money(n*t.price);document.querySelector("#continueTotal").textContent=money(n*t.price)})}
function paymentPage(b){paymentBooking=b;modal("Demo payment",`<div class="notice">This is a payment interface preview. No money will be collected and no real payment gateway is connected.</div><div class="booking-summary"><div class="summary-line"><span>Booking ID</span><b>${b.id}</b></div><div class="summary-line"><span>Amount due</span><b>${money(b.total)}</b></div><div class="summary-line"><span>Travelers</span><b>${b.travelers}</b></div></div><form id="paymentForm"><div class="form-field"><label>Choose payment method</label><select name="method"><option>UPI</option><option>Card</option><option>Net Banking</option></select></div><div class="form-field mt"><label>Demo transaction ID (optional)</label><input name="transaction" placeholder="Enter a test reference"></div><button class="btn btn-primary btn-block mt">Simulate demo payment</button></form><p class="muted">Selecting this button only changes the local demo status to “Demo paid”.</p>`)}
function tripForm(t){const edit=!!t;modal(edit?"Edit trip":"Create a trip",`<form id="tripForm"><div class="form-grid">
<div class="form-field full"><label>Trip title *</label><input name="title" required value="${esc(t?.title||"")}" placeholder="e.g. Hidden valleys of Kerala"></div>
<div class="form-field"><label>Destination *</label><input name="destination" required value="${esc(t?.destination||"")}" placeholder="City, State"></div>
<div class="form-field"><label>Category *</label><select name="category" required>${["Nature","Adventure","Beach","Culture","City","Wellness"].map(x=>`<option ${t?.category===x?"selected":""}>${x}</option>`).join("")}</select></div>
<div class="form-field full"><label>Description *</label><textarea name="description" required>${esc(t?.description||"")}</textarea></div>
<div class="form-field full"><label>Trip image URL</label><input name="image" type="url" value="${esc(t?.image||"")}" placeholder="https://…"></div>
<div class="form-field"><label>Starting date *</label><input name="startDate" type="date" required value="${t?.startDate||""}"></div>
<div class="form-field"><label>Ending date *</label><input name="endDate" type="date" required value="${t?.endDate||""}"></div>
<div class="form-field"><label>Duration (days) *</label><input name="duration" type="number" min="1" required value="${t?.duration||1}"></div>
<div class="form-field"><label>Price per person (₹) *</label><input name="price" type="number" min="1" required value="${t?.price||""}"></div>
<div class="form-field"><label>Total available seats *</label><input name="seats" type="number" min="1" required value="${t?.seats||""}"></div>
<div class="form-field"><label>Meeting point</label><input name="meeting" value="${esc(t?.meeting||"")}"></div>
<div class="form-field"><label>Organizer contact</label><input name="contact" value="${esc(t?.contact||"")}"></div>
<div class="form-field full"><label>Included services</label><textarea name="included">${esc(t?.included||"")}</textarea></div>
<div class="form-field full"><label>Excluded services</label><textarea name="excluded">${esc(t?.excluded||"")}</textarea></div>
</div><p class="muted">New trips are submitted with Pending status and will not appear in Traveler Explore until demo-approved.</p><button class="btn btn-primary btn-block mt">${edit?"Save changes":"Submit trip for approval"}</button></form>`,true)}
function profileForm(){const p=store.getProfile();modal("Edit profile",`<form id="profileForm"><div class="form-grid"><div class="form-field full"><label>Name</label><input name="name" required value="${esc(p.name)}"></div><div class="form-field"><label>Email</label><input name="email" type="email" required value="${esc(p.email)}"></div><div class="form-field"><label>Phone</label><input name="phone" required value="${esc(p.phone)}"></div><div class="form-field full"><label>Organization name</label><input name="organization" value="${esc(p.organization||"")}"></div></div><button class="btn btn-primary btn-block mt">Save profile</button></form>`)}
document.addEventListener("click",e=>{
 const pageBtn=e.target.closest("[data-page]");if(pageBtn){go(pageBtn.dataset.page);return}
 const close=e.target.closest("[data-close]");if(close){if(close.classList.contains("modal-backdrop")&&e.target!==close)return;closeModal();return}
 const b=e.target.closest("[data-action]");if(!b)return;const a=b.dataset.action,id=b.dataset.id;
 if(a==="details")tripDetails(id);
 if(a==="search"){const q=document.querySelector("#homeSearch")?.value||"";go("explore");const input=document.querySelector("#tripSearch");if(input){input.value=q;renderExploreFilters()}}
 if(a==="book"){const t=store.getTrips().find(x=>x.id===id);if(t)bookingForm(t)}
 if(a==="create-trip")tripForm(null);
 if(a==="edit-trip")tripForm(store.getTrips().find(x=>x.id===id));
 if(a==="delete-trip"){if(confirm("Delete this trip from local demo data?")){store.setTrips(store.getTrips().filter(t=>t.id!==id));render();toast("Trip deleted")}}
 if(a==="edit-profile")profileForm();
 if(a==="logout"){if(confirm("Reset the demo role to Traveler?")){document.querySelector("#roleSwitch").value="traveler";role="traveler";go("home");toast("Demo switched to Traveler")}}
 if(a==="settings")toast("Settings are available in this browser demo.");
 if(a==="support")modal("Help & support",`<p>Need help testing TripFlow? This is a frontend prototype. No real bookings, payments or support service are connected.</p><button class="btn btn-primary btn-block" data-close>Got it</button>`);
});
document.addEventListener("input",e=>{if(["tripSearch"].includes(e.target.id))renderExploreFilters()});
document.addEventListener("change",e=>{
 if(["categoryFilter","sortFilter"].includes(e.target.id))renderExploreFilters();
 if(e.target.id==="roleSwitch"){role=e.target.value;page=role==="traveler"?"home":"dashboard";render()}
 if(e.target.classList.contains("booking-status")){const bs=store.getBookings().map(b=>b.id===e.target.dataset.id?{...b,status:e.target.value}:b);store.setBookings(bs);toast("Booking status updated")}
 if(e.target.classList.contains("approval-status")){const ts=store.getTrips().map(t=>t.id===e.target.dataset.id?{...t,status:e.target.value,remarks:"Updated using demo approval controls"}:t);store.setTrips(ts);render();toast("Demo trip status updated")}
 if(e.target.dataset.bookfilter){document.querySelectorAll("[data-bookfilter]").forEach(x=>x.classList.toggle("active",x===e.target));filterBookings(e.target.dataset.bookfilter)}
});
document.addEventListener("submit",e=>{
 e.preventDefault();const fd=new FormData(e.target),data=Object.fromEntries(fd.entries());
 if(e.target.id==="bookingForm"){try{const b=createBooking(activeTrip,data);closeModal();paymentPage(b)}catch(err){toast(err.message,true)}}
 if(e.target.id==="paymentForm"){const bs=store.getBookings().map(b=>b.id===paymentBooking.id?{...b,payment:"Demo paid",status:"Confirmed"}:b);store.setBookings(bs);closeModal();toast("Demo payment recorded locally — no money was charged.");go("bookings");}
 if(e.target.id==="tripForm"){const ts=store.getTrips(),old=ts.find(t=>t.id===activeTrip?.id);const item={...old,...data,id:old?.id||"TF"+Date.now().toString().slice(-6),duration:Number(data.duration),price:Number(data.price),seats:Number(data.seats),booked:old?.booked||0,image:data.image||"https://placehold.co/900x500/e8f2ec/174c3b?text=TripFlow",organizer:store.getProfile().organization||store.getProfile().name,status:old?.status==="Approved"?"Approved":"Pending",remarks:old?.remarks||""};store.setTrips(old?ts.map(t=>t.id===old.id?item:t):[item,...ts]);closeModal();render();toast(old?"Trip updated":"Trip submitted — pending demo approval")}
 if(e.target.id==="profileForm"){store.setProfile(data);closeModal();render();toast("Profile saved locally")}
});
document.querySelector("#themeToggle").addEventListener("click",()=>{const t=store.getTheme()==="light"?"dark":"light";store.setTheme(t);document.body.classList.toggle("dark",t==="dark");document.querySelector("#themeToggle").textContent=t==="dark"?"☀":"☾"});
document.body.classList.toggle("dark",store.getTheme()==="dark");document.querySelector("#themeToggle").textContent=store.getTheme()==="dark"?"☀":"☾";
render();

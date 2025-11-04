
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});


//  Firebase SDK Imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getDatabase, ref, set, get, child } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-database.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";


//  Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyCEjf8Dw8Fa953ymGas9rjJECouc815G0o",
  authDomain: "application-26362.firebaseapp.com",
  databaseURL: "https://application-26362-default-rtdb.firebaseio.com",
  projectId: "application-26362",
  storageBucket: "application-26362.appspot.com",
  messagingSenderId: "99882695697",
  appId: "1:99882695697:web:3a5783e3133e4683f105b0",
  measurementId: "G-30Z1GHCGS4"
};

//  Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const auth = getAuth(app);


//  Get ids
const nameInput = document.getElementById('name');
const doctorInput = document.getElementById('doctor');
const dateInput = document.getElementById('date');
const timeInput = document.getElementById('time');
const submitBtn = document.getElementById('submitbtn');

// Display section elements
const bookingCard = document.getElementById('bookingDetails');
const emailDisplay = document.getElementById('userEmail');
const nameDisplay = document.getElementById('userName');
const doctorDisplay = document.getElementById('userDoctor');
const dateDisplay = document.getElementById('userDate');
const timeDisplay = document.getElementById('userTime');



onAuthStateChanged(auth, (user) => {
  if (user) {
    console.log(" Logged in as:", user.email);

    const bookingRef = ref(db, "bookings/" + user.uid);

    get(bookingRef)
      .then((snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.val();
          console.log(" Booking data:", data);

    
          emailDisplay.textContent = data.email;
          nameDisplay.textContent = data.name;
          doctorDisplay.textContent = data.doctor;
          dateDisplay.textContent = data.date;
          timeDisplay.textContent = data.time;

    
          bookingCard.classList.remove("hidden");
        } else {
          console.warn(" No booking found for this user yet.");
        }
      })
      .catch((error) => {
        console.error(" Error fetching data:", error);
      });

    submitBtn.addEventListener("click", (e) => {
      e.preventDefault();

      set(bookingRef, {
        email: user.email,
        name: nameInput.value,
        doctor: doctorInput.value,
        date: dateInput.value,
        time: timeInput.value
      })
        .then(() => {
          alert(" Appointment booked successfully!");
        })
        .catch((error) => {
          console.error(" Error saving appointment:", error);
        });
    });

  } else {
    console.warn(" User not logged in.");

  }
});

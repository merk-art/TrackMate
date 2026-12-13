
// ======================================
// TRACKMATE - JAVASCRIPT
// ======================================


// 1. FIND HTML ELEMENTS

const walkingBtn = document.getElementById("walking-btn");
const cyclingBtn = document.getElementById("cycling-btn");

const activityStatus = document.getElementById("activity-status");
const timerDisplay = document.getElementById("timer");

const startBtn = document.getElementById("start-btn");
const pauseBtn = document.getElementById("pause-btn");
const resetBtn = document.getElementById("reset-btn");

const locationBtn = document.getElementById("location-btn");
const locationStatus = document.getElementById("location-status");

const startTrackingBtn = document.getElementById("start-tracking-btn");
const stopTrackingBtn = document.getElementById("stop-tracking-btn");


// 2. CREATE VARIABLES

let selectedActivity = "";

let seconds = 0;
let timerInterval = null;

let watchId = null;


// 3. SELECT WALKING OR CYCLING

walkingBtn.addEventListener("click", function() {

    selectedActivity = "walking";

    activityStatus.textContent = "🚶‍♂️ Walking selected";

});


cyclingBtn.addEventListener("click", function() {

    selectedActivity = "cycling";

    activityStatus.textContent = "🚴‍♂️ Cycling selected";

});


// 4. DISPLAY TIMER

function updateTimer() {

    let hours = Math.floor(seconds / 3600);

    let minutes = Math.floor((seconds % 3600) / 60);

    let remainingSeconds = seconds % 60;

    timerDisplay.textContent =
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(remainingSeconds).padStart(2, "0");

}


// 5. START TIMER

startBtn.addEventListener("click", function() {

    if (selectedActivity === "") {

        alert("Please select walking or cycling first!");

        return;

    }

    if (timerInterval !== null) {

        return;

    }

    activityStatus.textContent = selectedActivity + " in progress!";

    timerInterval = setInterval(function() {

        seconds++;

        updateTimer();

    }, 1000);

});


// 6. PAUSE TIMER

pauseBtn.addEventListener("click", function() {

    clearInterval(timerInterval);

    timerInterval = null;

    activityStatus.textContent = "Activity paused";

});


// 7. RESET TIMER

resetBtn.addEventListener("click", function() {

    clearInterval(timerInterval);

    timerInterval = null;

    seconds = 0;

    updateTimer();

    activityStatus.textContent = "Activity reset";

});


// 8. FIND LOCATION ONCE

locationBtn.addEventListener("click", function() {

    if (!navigator.geolocation) {

        locationStatus.textContent =
            "GPS is not supported by this browser.";

        return;

    }

    locationStatus.textContent = "Finding your location...";

    navigator.geolocation.getCurrentPosition(

        function(position) {

            const latitude = position.coords.latitude;

            const longitude = position.coords.longitude;

            locationStatus.textContent =
                "Latitude: " + latitude +
                " | Longitude: " + longitude;

            console.log("GPS SUCCESS!");

            console.log("Latitude:", latitude);

            console.log("Longitude:", longitude);

        },

        function(error) {

            console.log("GPS ERROR:", error.code);

            console.log("Message:", error.message);

            if (error.code === 1) {

                locationStatus.textContent =
                    "Permission denied. Check browser settings.";

            }

            else if (error.code === 2) {

                locationStatus.textContent =
                    "Location unavailable. Check location settings.";

            }

            else if (error.code === 3) {

                locationStatus.textContent =
                    "Location request timed out. Try again.";

            }

            else {

                locationStatus.textContent =
                    "Unknown location error.";

            }

        },

        {
            enableHighAccuracy: false,
            timeout: 60000,
            maximumAge: 30000
        }

    );

});


// 9. START CONTINUOUS GPS TRACKING

function startTracking() {

    if (watchId !== null) {

        return;

    }

    if (!navigator.geolocation) {

        locationStatus.textContent =
            "GPS is not supported by this browser.";

        return;

    }

    locationStatus.textContent = "Starting GPS tracking...";

    watchId = navigator.geolocation.watchPosition(

        function(position) {

            const latitude = position.coords.latitude;

            const longitude = position.coords.longitude;

            locationStatus.textContent =
                `Tracking... Latitude: ${latitude}, Longitude: ${longitude}`;

            console.log("GPS TRACKING UPDATE");

            console.log("Latitude:", latitude);

            console.log("Longitude:", longitude);

            console.log("Accuracy:", position.coords.accuracy, "metres");

        },

        function(error) {

            locationStatus.textContent =
                "GPS Error: " + error.message;

            console.log("Tracking error:", error);

        },

        {
            enableHighAccuracy: true,
            timeout: 60000,
            maximumAge: 0
        }

    );

}


// 10. START TRACKING BUTTON

startTrackingBtn.addEventListener("click", startTracking);


// 11. STOP TRACKING BUTTON

stopTrackingBtn.addEventListener("click", function() {

    if (watchId !== null) {

        navigator.geolocation.clearWatch(watchId);

        watchId = null;

        locationStatus.textContent = "GPS tracking stopped.";

    }

});


// ======================================
// END OF TRACKMATE JAVASCRIPT
// ======================================

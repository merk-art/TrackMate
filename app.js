// 1. Find the HTML elements
const walkingBtn = document.getElementById("walking-btn");
const cyclingBtn = document.getElementById("cycling-btn");

const activityStatus = document.getElementById("activity-status");
const timerDisplay = document.getElementById("timer");

const startBtn = document.getElementById("start-btn");
const pauseBtn = document.getElementById("pause-btn");
const resetBtn = document.getElementById("reset-btn");

//2.create variables

let selectedActivity = "";

let seconds = 0;
let timerInterval = null;
let watchId = null;

//3. select walking or cycling

walkingBtn.addEventListener("click" , function(){
    selectedActivity = "walking";

    activityStatus.textContent = "🚶‍♂️ walking selected";

});

cyclingBtn.addEventListener("click" , function(){
    selectedActivity = "cycling";

    activityStatus.textContent = "🚴‍♂️ cycling selected";

});

//create a function display time

function updateTimer() {

    let hours = Math.floor(seconds / 3600);

    let minutes = Math.floor((seconds % 3600) / 60);

    let remainingSeconds = seconds % 60;

    timerDisplay.textContent =
    String(hours).padStart(2, "0") + ":" +
    String(minutes).padStart(2, "0") + ":" +
    String(remainingSeconds).padStart(2, "0");
}

//5.Start the Timer
startBtn.addEventListener("click" , function() {
    if (selectedActivity ==="") {
        alert("Please select walking or cycling first!");
        return;
    }

    if (timerInterval !== null) {
        return;
    }

    activityStatus.textContent = selectedActivity + "in progress!";

    timerInterval = setInterval(function() {

        seconds++;

        updateTimer();
        
    }, 1000);
});

//Pause timer
pauseBtn.addEventListener("click" , function() {
    
    clearInterval(timerInterval);

    timerInterval = null;

    activityStatus.textContent = "Activity paused";

});

//7. reset the timer

resetBtn.addEventListener("click" , function(){
    
    clearInterval(timerInterval);

    timerInterval = null;

    seconds = 0;

    updateTimer();

    activityStatus.textContent = "Activity reset";
});

//8.Find Location Button

const locationBtn = document.getElementById("location-btn");

const locationStatus = document.getElementById("location-status");

locationBtn.addEventListener("click" , function() {

    // check if browser support GPS

    if (!navigator.geolocation) {

        locationStatus.textContent =
        "GPS is not supported by this browser.";

        return;

    }

    locationStatus.textContent = "Finding your location...";

    const startTrackingBtn = document.getElementById("start-tracking-btn");
const stopTrackingBtn = document.getElementById("stop-tracking-btn");

function startTracking() {
    if (navigator.geolocation) {
        watchId = navigator.geolocation.watchPosition(
            function(position) {
                const latitude = position.coords.latitude;
                const longitude = position.coords.longitude;

                locationStatus.textContent =
                    `Tracking... Latitude: ${latitude}, Longitude: ${longitude}`;
            },
            function(error) {
                locationStatus.textContent =
                    "GPS Error: " + error.message;
            },
            {
                enableHighAccuracy: true,
                timeout: 60000,
                maximumAge: 0
            }
        );
    } else {
        locationStatus.textContent =
            "Geolocation is not supported by this browser.";
    }
}
startTrackingBtn.addEventListener("click", startTracking);

    //Request current location

    navigator.geolocation.getCurrentPosition(
        function(position) {

            const latitude = position.coords.latitude;

            const longitude = position.coords.longitude;

            locationStatus.textContent =
            "Latitude: "  + latitude +
            " | Longitude: " + longitude;

            console.log("GPS SUCCESS!");
            console.log("Latitude:", latitude);
            console.log("Longitude:" , longitude);

        },

        function(error) {

            console.log("GPS ERROR:" , error.code);
            console.log("Message:" , error.message);

            if (error.code === 1) {
                locationStatus.textContent =
                "permission denied. Check browser settings.";
            }

            else if (error.code === 2) {
                locationStatus.textContent =
                "Location Unavailable. Check windows location services.";
            }

            else if (error.code === 3) {
                locationStatus.textContent =
                "Location request timed out. Try again.";


            }

            else {
                locationStatus.textContent =
                "Uknown location error.";
            }
        },

        {
            enableHighAccuracy: false,
            timeout: 60000,
            maximumAge: 30000
        }

    );


});

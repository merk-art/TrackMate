
// ======================================
// TRACKMATE - JAVASCRIPT
// ======================================


// 1. FIND HTML ELEMENTS

const walkingBtn = document.getElementById("walking-btn");
const cyclingBtn = document.getElementById("cycling-btn");

const activityStatus = document.getElementById("activity-status");
const timerDisplay = document.getElementById("timer");
const distanceDisplay = document.getElementById("distance");

const startBtn = document.getElementById("start-btn");
const pauseBtn = document.getElementById("pause-btn");
const resetBtn = document.getElementById("reset-btn");

const locationBtn = document.getElementById("location-btn");
const locationStatus = document.getElementById("location-status");

const gpsDebug = document.getElementById("gps-debug");


// 2. CREATE VARIABLES

let selectedActivity = "";

let seconds = 0;
let timerInterval = null;

let watchId = null;

let totalDistance = 0;
let previousPosition = null;


// 3. SELECT WALKING OR CYCLING

walkingBtn.addEventListener("click", function() {

    if (timerInterval !== null) return;

    selectedActivity = "walking";

    activityStatus.textContent = "🚶‍♂️ Walking selected";

});


cyclingBtn.addEventListener("click", function() {

    if (timerInterval !== null) return;

    selectedActivity = "cycling";

    activityStatus.textContent = "🚴‍♂️ Cycling selected";

});


// 4. UPDATE TIMER DISPLAY

function updateTimer() {

    let hours = Math.floor(seconds / 3600);

    let minutes = Math.floor((seconds % 3600) / 60);

    let remainingSeconds = seconds % 60;

    timerDisplay.textContent =
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(remainingSeconds).padStart(2, "0");

}


// 5. UPDATE DISTANCE DISPLAY

function updateDistance() {

    distanceDisplay.textContent =
        totalDistance.toFixed(2) + " km";

}


// 6. CALCULATE DISTANCE USING HAVERSINE FORMULA

function calculateDistance(lat1, lon1, lat2, lon2) {

    const earthRadius = 6371;

    const toRadians = function(degrees) {

        return degrees * (Math.PI / 180);

    };

    const latitudeDifference =
        toRadians(lat2 - lat1);

    const longitudeDifference =
        toRadians(lon2 - lon1);

    const a =
        Math.sin(latitudeDifference / 2) ** 2 +
        Math.cos(toRadians(lat1)) *
        Math.cos(toRadians(lat2)) *
        Math.sin(longitudeDifference / 2) ** 2;

    const c = 2 * Math.atan2(
        Math.sqrt(a),
        Math.sqrt(1 - a)
    );

    return earthRadius * c;

}


// 7. START GPS TRACKING

function startGpsTracking() {

    if (watchId !== null) return;

    if (!navigator.geolocation) {

        locationStatus.textContent =
            "GPS is not supported by this browser.";

        return;

    }

    locationStatus.textContent = "Starting GPS tracking...";

    watchId = navigator.geolocation.watchPosition(

        function(position) {

            const currentPosition = {

                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
                accuracy: position.coords.accuracy,
                timestamp: position.timestamp

            };

            locationStatus.textContent =
                "GPS active. Accuracy: " +
                Math.round(currentPosition.accuracy) + " metres";

            console.log("GPS UPDATE:", currentPosition);

            // Ignore readings with poor accuracy
             gpsDebug.textContent =
             "GPS accuracy: " + currentPosition.accuracy.toFixed(1) + " metres";
           
            if (currentPosition.accuracy > 30) {

                locationStatus.textContent =
                "GPS signal weak. Accuracy: " +
                currentPosition.accuracy.toFixed(1) + " metres. Waiting for better signal...";

                console.log("GPS reading ignored: poor accuracy");

                return;

            }

            // Compare current position with previous position

            if (previousPosition !== null) {

                const segmentDistance = calculateDistance(

                    previousPosition.latitude,
                    previousPosition.longitude,

                    currentPosition.latitude,
                    currentPosition.longitude

                );

                const timeDifference =
                    (currentPosition.timestamp -
                    previousPosition.timestamp) / 1000;

                if (timeDifference > 0) {

                    const estimatedSpeed =
                        (segmentDistance / timeDifference) * 3600;
                        gpsDebug.textContent =
                    "Accuracy: " + currentPosition.accuracy.toFixed(1) + " m" +
                    " | Segment: " + (segmentDistance * 1000).toFixed(1) + " m" +
                    " | Speed: " + estimatedSpeed.toFixed(1) + " km/h";

                        gpsDebug.textContent =
                        "GPS accuracy: " + currentPosition.accuracy.toFixed(1) +
                        "m | Segment: " + (segmentDistance * 1000).toFixed(1) +
                        "m | Speed: " + estimatedSpeed.toFixed(1) + " km/h";

                    // Ignore tiny movements and implausible GPS jumps

                    if (
                        segmentDistance >= 0.002 &&
                        estimatedSpeed <= 60
                    ) {

                        totalDistance += segmentDistance;

                        updateDistance();

                        console.log(
                            "Distance:",
                            totalDistance.toFixed(3),
                            "km"
                        );

                    }

                }

            }

            previousPosition = currentPosition;

        },

        function(error) {

            locationStatus.textContent =
                "GPS Error: " + error.message;

            console.log("GPS ERROR:", error);

        },

        {

            enableHighAccuracy: true,
            timeout: 60000,
            maximumAge: 0

        }

    );

}


// 8. START TIMER AND GPS TOGETHER

startBtn.addEventListener("click", function() {

    if (selectedActivity === "") {

        alert("Please select walking or cycling first!");

        return;

    }

    if (timerInterval !== null) return;

    activityStatus.textContent =
        selectedActivity + " in progress!";

    startGpsTracking();

    timerInterval = setInterval(function() {

        seconds++;

        updateTimer();

    }, 1000);

});


// 9. PAUSE TIMER AND GPS

pauseBtn.addEventListener("click", function() {

    clearInterval(timerInterval);

    timerInterval = null;

    if (watchId !== null) {

        navigator.geolocation.clearWatch(watchId);

        watchId = null;

    }

    // Avoid calculating distance across a paused period

    previousPosition = null;

    activityStatus.textContent = "Activity paused";

    locationStatus.textContent = "GPS tracking paused.";

});


// 10. RESET ACTIVITY

resetBtn.addEventListener("click", function() {

    clearInterval(timerInterval);

    timerInterval = null;

    if (watchId !== null) {

        navigator.geolocation.clearWatch(watchId);

        watchId = null;

    }

    seconds = 0;

    totalDistance = 0;

    previousPosition = null;

    updateTimer();

    updateDistance();

    activityStatus.textContent = "Activity reset";

    locationStatus.textContent =
        "Location not detected yet.";

});


// 11. FIND LOCATION ONCE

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

            locationStatus.textContent =
                "GPS Error: " + error.message;

            console.log("GPS ERROR:", error);

        },

        {

            enableHighAccuracy: true,
            timeout: 60000,
            maximumAge: 30000

        }

    );

});


// ======================================
// END OF TRACKMATE JAVASCRIPT
// ======================================

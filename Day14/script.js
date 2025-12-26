// --- DOM ELEMENTS ---
const clockDisplay = document.getElementById('clock-display');
const alarmTimeInput = document.getElementById('alarm-time');
const setAlarmBtn = document.getElementById('set-alarm-btn');
const alarmStatus = document.getElementById('alarm-status');
const alarmSound = document.getElementById('alarm-sound');
const mainContainer = document.querySelector('.w-full.max-w-lg');

// --- STATE VARIABLES ---
let alarmTime = null;
let isAlarmSet = false;

// --- CORE CLOCK FUNCTIONALITY ---

/**
 * Updates the clock display every second.
 */
function updateClock() {
    const now = new Date();
    
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    // Determine AM/PM and convert to 12-hour format
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // The hour '0' should be '12'
    hours = String(hours).padStart(2, '0');

    const timeString = `${hours}:${minutes}:${seconds} ${ampm}`;
    clockDisplay.textContent = timeString;
    
    // Check if the alarm needs to ring
    checkAlarm(now, minutes, seconds, ampm);
}

/**
 * Checks if the current time matches the set alarm time.
 */
function checkAlarm(now, currentMinutes, currentSeconds, currentAmPm) {
    if (!isAlarmSet || alarmTime === null) {
        return;
    }

    // Get the set time components
    // Input value is in HH:MM (24h) format, e.g., "14:30"
    const [alarmHours24, alarmMinutes] = alarmTime.split(':');
    
    // Convert current time to 24h format for comparison, but only for the hour itself
    const currentHours24 = now.getHours(); 

    // Reconstruct the current time into a comparable HH:MM string (24h)
    const currentTime24 = `${String(currentHours24).padStart(2, '0')}:${currentMinutes}`;


    // Alarm condition: time matches AND seconds is 00 (to trigger once)
    if (currentTime24 === alarmTime && currentSeconds === '00') {
        triggerAlarm();
    }
}


// --- ALARM CONTROL FUNCTIONS ---

/**
 * Handles the logic for setting and clearing the alarm.
 */
function handleSetClearAlarm() {
    if (isAlarmSet) {
        // Clear the alarm
        clearAlarm();
    } else {
        // Set the alarm
        const timeValue = alarmTimeInput.value;
        if (timeValue) {
            alarmTime = timeValue;
            isAlarmSet = true;
            setAlarmBtn.textContent = 'Clear Alarm';
            setAlarmBtn.classList.remove('bg-indigo-600', 'hover:bg-indigo-700');
            setAlarmBtn.classList.add('bg-red-600', 'hover:bg-red-700');
            
            // Format time for status display (simple 24hr display for status)
            alarmStatus.textContent = `Alarm set for ${alarmTime}`;
        } else {
            alert('Please select a valid time.');
        }
    }
}

/**
 * Triggers the visual and audible alarm.
 */
function triggerAlarm() {
    alarmSound.play();
    mainContainer.classList.add('alarm-active');
    
    // Alert the user and provide a Snooze option in a real scenario
    if (confirm("ALARM RINGING! Press OK to stop.")) {
        stopAlarm();
    }
}

/**
 * Stops the alarm sound and visual effects.
 */
function stopAlarm() {
    alarmSound.pause();
    alarmSound.currentTime = 0; // Rewind the sound
    mainContainer.classList.remove('alarm-active');
    clearAlarm();
}

/**
 * Resets the alarm state without user interaction.
 */
function clearAlarm() {
    alarmTime = null;
    isAlarmSet = false;
    setAlarmBtn.textContent = 'Set Alarm';
    setAlarmBtn.classList.remove('bg-red-600', 'hover:bg-red-700');
    setAlarmBtn.classList.add('bg-indigo-600', 'hover:bg-indigo-700');
    alarmStatus.textContent = 'No alarm set.';
}


// --- EVENT LISTENERS AND INITIALIZATION ---
setAlarmBtn.addEventListener('click', handleSetClearAlarm);

// Start the clock updates
setInterval(updateClock, 1000);

// Initialize the clock display immediately
updateClock();
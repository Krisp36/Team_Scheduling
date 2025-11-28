// --- CONFIGURATION ---
// PASTE YOUR GOOGLE SCRIPT URL BETWEEN THE QUOTES BELOW:
const scriptURL = 'https://script.google.com/macros/s/AKfycbz-qQFq_Zd69LEOF5uw3g4G3pUEQN2T44NwinSP1VjvzGf7bsAxtMXlAstTLmgrQT2K/exec'; 

const grid = document.getElementById('grid');
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const startHour = 9;
const endHour = 16; 

// --- 1. FUNCTION TO DRAW THE GRID ---
function initGrid() {
    // Clear existing grid if any
    grid.innerHTML = '';

    // Add empty top-left corner
    const corner = document.createElement('div');
    grid.appendChild(corner);

    // Add Day Headers (Mon, Tue...)
    days.forEach(day => {
        const header = document.createElement('div');
        header.className = 'header-cell';
        header.innerText = day;
        grid.appendChild(header);
    });

    // Create Rows for each hour
    for (let hour = startHour; hour <= endHour; hour++) {
        // Add Time Label (e.g., 9:00)
        const timeLabel = document.createElement('div');
        timeLabel.className = 'time-label';
        timeLabel.innerText = `${hour}:00`;
        grid.appendChild(timeLabel);

        // Add 5 clickable slots for this hour
        for (let d = 0; d < 5; d++) {
            const slot = document.createElement('div');
            slot.className = 'slot';
            slot.dataset.day = days[d];
            slot.dataset.hour = hour;
            
            // Toggle green selection on click
            slot.addEventListener('click', () => {
                slot.classList.toggle('selected');
            });
            
            grid.appendChild(slot);
        }
    }
}

// --- 2. SAVE BUTTON LOGIC (Connects to Google Sheets) ---
document.getElementById('saveBtn').addEventListener('click', () => {
    const name = document.getElementById('username').value;
    if(!name) {
        alert("Please enter your name!");
        return;
    }

    const saveButton = document.getElementById('saveBtn');
    saveButton.innerText = "Saving...";
    saveButton.disabled = true;

    // Collect Data from Green Slots
    const selectedSlots = document.querySelectorAll('.slot.selected');
    const availability = [];
    selectedSlots.forEach(slot => {
        availability.push(`${slot.dataset.day} ${slot.dataset.hour}:00`);
    });

    // Send Data to Google Sheets
    fetch(scriptURL, {
        method: 'POST',
        mode: 'no-cors', // Important for Google Sheets
        headers: {
            'Content-Type': 'text/plain',
        },
        body: JSON.stringify({ name: name, slots: availability })
    })
    .then(response => {
        alert("Success! Your availability is saved to the Google Sheet.");
        saveButton.innerText = "Save My Availability";
        saveButton.disabled = false;
    })
    .catch(error => {
        console.error('Error!', error.message);
        alert("Something went wrong. Check the console.");
        saveButton.innerText = "Save My Availability";
        saveButton.disabled = false;
    });
});

// --- 3. START THE APP ---
initGrid();
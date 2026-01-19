// Reader page JavaScript
// Retrieves and displays notes from localStorage every 2 seconds

let retrieveInterval = null; // Interval for auto-retrieval

// Initialize the reader page
function initReader() {
    // Load and display notes immediately
    retrieveAndDisplayNotes();
    
    // Set up auto-retrieval interval (every 2 seconds)
    retrieveInterval = setInterval(retrieveAndDisplayNotes, 2000);
}

// Retrieve notes from localStorage and display them
function retrieveAndDisplayNotes() {
    const container = document.getElementById('notes-container');
    if (!container) {
        return;
    }
    
    // Clear existing displayed notes
    container.innerHTML = '';
    
    // Retrieve notes from localStorage
    const storedNotes = localStorage.getItem(MESSAGES.STORAGE_KEY);
    
    if (storedNotes) {
        try {
            const notesData = JSON.parse(storedNotes);
            
            if (notesData.length === 0) {
                displayNoNotes(container);
            } else {
                // Display each note
                notesData.forEach(noteData => {
                    displayNote(container, noteData);
                });
            }
        } catch (e) {
            console.error('Error parsing notes from storage:', e);
            displayNoNotes(container);
        }
    } else {
        displayNoNotes(container);
    }
    
    // Update last retrieved time
    updateLastRetrievedTime();
}

// Display a single note
function displayNote(container, noteData) {
    const noteDiv = document.createElement('div');
    noteDiv.className = 'reader-note';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'reader-note-content';
    contentDiv.textContent = noteData.content || '';
    
    noteDiv.appendChild(contentDiv);
    container.appendChild(noteDiv);
}

// Display "no notes" message
function displayNoNotes(container) {
    const noNotesDiv = document.createElement('div');
    noNotesDiv.className = 'no-notes';
    noNotesDiv.textContent = MESSAGES.NO_NOTES;
    container.appendChild(noNotesDiv);
}

// Update the last retrieved time display
function updateLastRetrievedTime() {
    const timeDisplay = document.getElementById('last-retrieved-time');
    if (timeDisplay) {
        const now = new Date();
        const timeString = now.toLocaleTimeString(MESSAGES.TIME_FORMAT);
        timeDisplay.textContent = `${MESSAGES.LAST_RETRIEVED} ${timeString}`;
    }
}

// Initialize when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initReader);
} else {
    initReader();
}

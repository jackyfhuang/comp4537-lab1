// Writer page JavaScript
// Manages note creation, removal, and manual saving to localStorage

let notes = []; // Array to store Note instances
let noteIdCounter = 0; // Counter for unique note IDs

// Initialize the writer page
function initWriter() {
    // Load existing notes from localStorage
    loadNotesFromStorage();
    
    // Set up add button
    const addButton = document.getElementById('add-note-btn');
    if (addButton) {
        addButton.addEventListener('click', addNewNote);
    }
    
    // Set up save button
    const saveButton = document.getElementById('save-notes-btn');
    if (saveButton) {
        saveButton.addEventListener('click', handleSaveClick);
    }
    
    // Display initial timestamp if notes exist
    updateLastSavedTimeDisplay();
}

// Load existing notes from localStorage and populate the page
function loadNotesFromStorage() {
    const storedNotes = localStorage.getItem(MESSAGES.STORAGE_KEY);
    if (storedNotes) {
        try {
            const notesData = JSON.parse(storedNotes);
            const container = document.getElementById('notes-container');
            
            if (container && notesData.length > 0) {
                // Find the highest ID to set the counter
                let maxId = 0;
                notesData.forEach(note => {
                    if (note.id > maxId) {
                        maxId = note.id;
                    }
                });
                noteIdCounter = maxId + 1;
                
                // Create Note objects for each stored note
                notesData.forEach(noteData => {
                    const note = new Note(noteData.id, noteData.content || '', container, removeNoteFromArray);
                    notes.push(note);
                });
            }
        } catch (e) {
            console.error('Error loading notes from storage:', e);
        }
    }
}

// Add a new empty note
function addNewNote() {
    const container = document.getElementById('notes-container');
    if (container) {
        const newNote = new Note(noteIdCounter++, '', container, removeNoteFromArray);
        notes.push(newNote);
    }
}

// Remove a note from the notes array
function removeNoteFromArray(noteId) {
    notes = notes.filter(note => note.id !== noteId);
}

// Handle save button click
function handleSaveClick() {
    saveNotesToStorage();
    updateLastSavedTimeDisplay();
}

// Save all notes to localStorage
function saveNotesToStorage() {
    // Remove notes that have been deleted from DOM
    notes = notes.filter(note => {
        const wrapper = document.querySelector(`[data-note-id="${note.id}"]`);
        return wrapper !== null;
    });
    
    const notesData = notes.map(note => note.toObject());
    localStorage.setItem(MESSAGES.STORAGE_KEY, JSON.stringify(notesData));
}

// Update the last saved time display
function updateLastSavedTimeDisplay() {
    const timeDisplay = document.getElementById('last-saved-time');
    if (timeDisplay) {
        const now = new Date();
        const timeString = now.toLocaleTimeString(MESSAGES.TIME_FORMAT);
        timeDisplay.textContent = `${MESSAGES.LAST_SAVED} ${timeString}`;
    }
}

// Initialize when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWriter);
} else {
    initWriter();
}

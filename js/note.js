// Note class using Object Constructor pattern
// This class encapsulates a note with its textarea, remove button, and methods
function Note(id, content, container, onRemoveCallback) {
    this.id = id;
    this.content = content;
    this.container = container;
    this.onRemoveCallback = onRemoveCallback || null;
    
    // Create textarea element
    this.textarea = document.createElement('textarea');
    this.textarea.className = 'note-textarea';
    this.textarea.value = content;
    this.textarea.rows = 4;
    this.textarea.cols = 50;
    
    // Create remove button
    this.removeButton = document.createElement('button');
    this.removeButton.className = 'btn btn-danger remove-btn';
    this.removeButton.textContent = MESSAGES.REMOVE_BUTTON;
    
    // Create wrapper div for this note
    this.noteWrapper = document.createElement('div');
    this.noteWrapper.className = 'note-wrapper';
    this.noteWrapper.dataset.noteId = id;
    
    // Append textarea and button to wrapper
    this.noteWrapper.appendChild(this.textarea);
    this.noteWrapper.appendChild(this.removeButton);
    
    // Append wrapper to container
    this.container.appendChild(this.noteWrapper);
    
    // Add event listener to remove button
    const self = this;
    this.removeButton.addEventListener('click', function() {
        self.remove();
    });
    
    // Add event listener to textarea for content changes
    this.textarea.addEventListener('input', function() {
        self.content = self.textarea.value;
    });
}

// Method to get current content
Note.prototype.getContent = function() {
    return this.textarea.value;
};

// Method to remove this note from DOM and localStorage
Note.prototype.remove = function() {
    // Remove from DOM
    if (this.noteWrapper && this.noteWrapper.parentNode) {
        this.noteWrapper.parentNode.removeChild(this.noteWrapper);
    }
    
    // Remove from localStorage immediately
    const notes = JSON.parse(localStorage.getItem(MESSAGES.STORAGE_KEY) || '[]');
    const updatedNotes = notes.filter(note => note.id !== this.id);
    localStorage.setItem(MESSAGES.STORAGE_KEY, JSON.stringify(updatedNotes));
    
    // Call callback to remove from notes array if provided
    if (this.onRemoveCallback && typeof this.onRemoveCallback === 'function') {
        this.onRemoveCallback(this.id);
    }
};

// Method to get note data as object
Note.prototype.toObject = function() {
    return {
        id: this.id,
        content: this.getContent()
    };
};

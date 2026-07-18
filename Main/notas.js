var content = [
    {
        title: "Welcome",
        date: "18/06/2026",
        content: `<span><strong>Write here!</strong></span>`
    }
];

// Cargar notas guardadas al iniciar
function loadNotes() {
    const saved = localStorage.getItem("miNotas");
    if (saved) {
        content = JSON.parse(saved);
    }
    renderNotes();
}

function renderNotes() {
    const container = document.getElementById("notesContainer");
    container.innerHTML = "";

    content.forEach((note, index) => {
        const noteDiv = document.createElement("div");
        noteDiv.style.marginBottom = "16px";

        noteDiv.innerHTML = `
            <h4 style="color: black; margin: 0 0 4px 0;">${note.title}</h4>
            <p style="color: #666; font-size: 12px; margin: 0 0 8px 0;">${note.date}</p>
            <div contenteditable="true"
                 style="color: black; min-height: 50px; outline: none; border: 1px solid #ccc; border-radius: 4px; padding: 8px; background: white;"
                 onblur="updateNote(${index}, this.innerHTML)">${note.content}</div>
            <button onclick="deleteNote(${index})" style="background: red; color: white; border: none; padding: 4px 8px; border-radius: 4px; cursor: pointer; margin-top: 6px;">Eliminar</button>
        `;

        container.appendChild(noteDiv);
    });
}

function addNote() {
    const title = prompt("Título de la nota:");
    if (!title) return;

    content.push({
        title: title,
        date: new Date().toLocaleDateString(),
        content: "Escribe aquí..."
    });

    saveNotes();
    renderNotes();
}

function updateNote(index, newContent) {
    content[index].content = newContent;
    saveNotes();
}

function deleteNote(index) {
    if (confirm("¿Eliminar esta nota?")) {
        content.splice(index, 1);
        saveNotes();
        renderNotes();
    }
}

function saveNotes() {
    localStorage.setItem("miNotas", JSON.stringify(content));
}

// Iniciar
loadNotes();

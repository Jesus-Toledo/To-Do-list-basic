const input = document.querySelector("#input");
const button = document.querySelector("#escucha");
const resultado = document.querySelector("#resultado");

// Limpiar cualquier elemento existente mal formado
resultado.innerHTML = '';

button.addEventListener("click", agregarTareaDesdeInput);

function agregarTareaDesdeInput() {
    let tarea = input.value.trim();
    if (tarea !== "") {
        agregarTarea(tarea);
        input.value = "";
        input.focus(); // Para mejor UX
    } else {
        alert("Aún no has escrito la tarea.");
    }
}

function agregarTarea(textoTarea) {
    // Crear elemento li
    let li = document.createElement("li");
    
    // Crear checkbox
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    
    // Crear span para el contenido
    let contenidoTarea = document.createElement("span");
    contenidoTarea.className = "task-content";
    contenidoTarea.textContent = textoTarea;
    
    // Crear botón eliminar
    let botonEliminar = document.createElement("button");
    botonEliminar.className = "delete-btn";
    botonEliminar.textContent = "🗑️";
    botonEliminar.title = "Eliminar tarea";
    
    // Agregar event listeners
    checkbox.addEventListener("change", function() {
        if (this.checked) {
            contenidoTarea.classList.add("task-completed");
        } else {
            contenidoTarea.classList.remove("task-completed");
        }
    });
    
    botonEliminar.addEventListener("click", function() {
        li.remove();
    });
    
    // Agregar elementos en el orden correcto
    li.appendChild(checkbox);
    li.appendChild(contenidoTarea);
    li.appendChild(botonEliminar);
    
    // Agregar al listado
    resultado.appendChild(li);
}

// Agregar tarea con Enter
input.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        agregarTareaDesdeInput();
    }
});

// Prevenir que se agreguen tareas vacías
input.addEventListener("input", function() {
    button.disabled = input.value.trim() === "";
});
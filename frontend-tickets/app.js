const API_URL = "http://localhost:8080/api/tickets";

const ticketForm = document.getElementById("ticketForm");
const listaTickets = document.getElementById("listaTickets");
const mensaje = document.getElementById("mensaje");
const btnActualizar = document.getElementById("btnActualizar");

document.addEventListener("DOMContentLoaded", listarTickets);

ticketForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const tipo = document.getElementById("tipo").value;
    const descripcion = document.getElementById("descripcion").value.trim();
    const prioridad = document.getElementById("prioridad").value;

    if (!nombre || !tipo || !descripcion || !prioridad) {
        mostrarMensaje("Completa todos los campos antes de registrar el ticket.", "error");
        return;
    }

    const nuevoTicket = {
        nombre: nombre,
        tipo: tipo,
        descripcion: descripcion,
        prioridad: prioridad,
        estado: "Registrado"
    };

    try {
        const respuesta = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(nuevoTicket)
        });

        if (!respuesta.ok) {
            throw new Error("No se pudo registrar el ticket.");
        }

        mostrarMensaje("Ticket registrado correctamente.", "exito");
        ticketForm.reset();
        listarTickets();

    } catch (error) {
        mostrarMensaje("Error al conectar con el backend. Verifica que Spring Boot esté ejecutándose.", "error");
        console.error(error);
    }
});

btnActualizar.addEventListener("click", listarTickets);

async function listarTickets() {
    try {
        const respuesta = await fetch(API_URL);

        if (!respuesta.ok) {
            throw new Error("No se pudo obtener la lista de tickets.");
        }

        const tickets = await respuesta.json();
        renderizarTickets(tickets);

    } catch (error) {
        listaTickets.innerHTML = `<p class="texto-vacio">No se pudo cargar la lista de tickets.</p>`;
        console.error(error);
    }
}

function renderizarTickets(tickets) {
    listaTickets.innerHTML = "";

    if (tickets.length === 0) {
        listaTickets.innerHTML = `<p class="texto-vacio">Aún no hay tickets registrados.</p>`;
        return;
    }

    tickets.forEach(ticket => {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("ticket");

        tarjeta.innerHTML = `
            <h3>Ticket #${ticket.id}</h3>
            <p><strong>Solicitante:</strong> ${ticket.nombre}</p>
            <p><strong>Tipo:</strong> ${ticket.tipo}</p>
            <p><strong>Descripción:</strong> ${ticket.descripcion}</p>
            <p><strong>Prioridad:</strong> <span class="etiqueta">${ticket.prioridad}</span></p>
            <p><strong>Estado:</strong> ${ticket.estado}</p>
        `;

        listaTickets.appendChild(tarjeta);
    });
}

function mostrarMensaje(texto, tipo) {
    mensaje.textContent = texto;
    mensaje.className = `mensaje ${tipo}`;

    setTimeout(() => {
        mensaje.textContent = "";
        mensaje.className = "mensaje";
    }, 3000);
}
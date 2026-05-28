// Referencias al DOM
const boton = document.getElementById("btnCargar");
const contenedor = document.getElementById("contenedor");

// Evento click del boton
boton.addEventListener("click", obtenerUsuarios);

// Cargar usuarios al abrir la pagina
document.addEventListener("DOMContentLoaded", obtenerUsuarios);

// Funcion para consumir la API
async function obtenerUsuarios() {
  try {
    const respuesta = await fetch("https://randomuser.me/api/?results=8");
    const datos = await respuesta.json();
    mostrarUsuarios(datos.results);
  } catch (error) {
    contenedor.innerHTML = "<p>Error al cargar los usuarios</p>";
    console.error(error);
  }
}

// Funcion para mostrar usuarios en el DOM
function mostrarUsuarios(usuarios) {
  contenedor.innerHTML = "";

  usuarios.forEach(usuario => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${usuario.picture.large}" alt="Foto de usuario">
      <h2>${usuario.name.first} ${usuario.name.last}</h2>
      <p>📍 ${usuario.location.country}</p>
      <p class="email">✉ ${usuario.email}</p>
    `;

    contenedor.appendChild(card);
  });
}

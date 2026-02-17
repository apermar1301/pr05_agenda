"use strict";

const formContacto = document.querySelector("#formContacto");
const btnAddTel = document.querySelector("#btnAddTel");
const btnBorrarTodo = document.querySelector("#btnBorrarTodo");

let contactos = [];
let telefonos = [];

formContacto.addEventListener("submit", agendar);
btnAddTel.addEventListener("click", addTel);
btnBorrarTodo.addEventListener("click", borrarAgenda);

function agendar(event) {
    event.preventDefault();

    const inpNombre = document.querySelector("#inpNombre").value;
    const inpApellidos = document.querySelector("#inpApellidos").value;
    const inpTelNumero = document.querySelector("#inpTelNumero").value;

    addContacto(inpNombre, inpApellidos, telefonos);
}

function addTel(event) {
    event.preventDefault();

    const inpTelNumero = document.querySelector("#inpTelNumero").value;

    showTel(inpTelNumero);
    telefonos.push(inpTelNumero);
    localStorage.setItem("telefonos", JSON.stringify(telefonos));
}

function addContacto(nombre, apellidos, telefono) {
    const contacto = {
        nombre,
        apellidos,
        telefono
    };

    contactos.push(contacto);
    localStorage.setItem("contactos", JSON.stringify(contactos));

    console.log(contactos);
    showContact(contacto);
}

function showContact(contacto) {
    const secContactos = document.querySelector("#secContactos");

    secContactos.innerHTML += `
        <p><b>Nombre:</b> ${contacto.nombre}</p>
        <p><b>Apellidos:</b> ${contacto.apellidos}</p>
        <p><b>Teléfonos:</b> ${contacto.telefono.join(", ")}</p>
        <hr>
    `;

    ulTelefonos.innerHTML = "";

}

function showTel(inpTelNumero) {
    const ulTelefonos = document.querySelector("#ulTelefonos");

    ulTelefonos.innerHTML += `
        <li>${inpTelNumero}</li>
    `;
}

function borrarAgenda() {
    secContactos.innerHTML = "";
}
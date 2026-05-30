// script.js

const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(e){
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    // Usuario y contraseña de prueba
    const correctUser = "admin";
    const correctPass = "1234";

    if(username === correctUser && password === correctPass){
        message.style.color = "lightgreen";
        message.textContent = "Login exitoso";
    } else {
        message.style.color = "salmon";
        message.textContent = "Usuario o contraseña incorrectos";
    }
});
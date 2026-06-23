// Validación de que los controles tengan datos
function validarFormularioCompleto() {
    const nombreMascota = document.getElementById("mascot-name").value.trim();
    const nombreDueno = document.getElementById("owner-name").value.trim();
    const telefono = document.getElementById("phone").value.trim();
    const especie = document.getElementById("especie").value;
    const tamano = document.getElementById("tamano").value;
    const fecha = document.getElementById("date").value;
    const horaIngreso = document.getElementById("hora-ingreso").value;
    const horaSalida = document.getElementById("hora-salida").value;

    // Verificar Checkboxes
    const chkUnas = document.getElementById("unas").checked;
    const chkOidos = document.getElementById("oidos").checked;

    // Validación condicional estricta
    if (nombreMascota === "" || nombreDueno === "" || telefono === "" ||
        especie === "" || tamano === "" || fecha === "" ||
        horaIngreso === "" || horaSalida === "" || (!chkUnas && !chkOidos)) {

        window.alert("❌ Error: Todos los controles del formulario deben tener un dato ingresado o seleccionado.");
    } else {
        window.alert("✅ Éxito: Todos los campos del formulario han sido correctamente completados.");
        mostrarDatosEnPantalla();
    }
}

// Validación de Tiempos/Fechas (Inicio no supere a Cierre)
function verificarHorarios() {
    const horaIngreso = document.getElementById("hora-ingreso").value;
    const horaSalida = document.getElementById("hora-salida").value;
    const fecha = document.getElementById("date").value;

    if (!horaIngreso || !horaSalida) {
        window.alert("Por favor ingresa ambas horas para realizar la verificación.");
        return;
    }

    // Comparamos los strings de hora
    if (horaIngreso >= horaSalida) {
        window.alert("❌ Error: La hora de inicio de la cita no puede superar ni ser igual a la hora de cierre.");
    } else {
        const ventanaExito = window.open("", "Reserva Exitosa", "width=400,height=200");
        ventanaExito.document.write(`
            <h3>📅 Cita Confirmada</h3>
            <p><strong>Fecha:</strong> ${fecha}</p>
            <p><strong>Hora Ingreso:</strong> ${horaIngreso}</p>
            <p><strong>Hora Salida:</strong> ${horaSalida}</p>
            <button onclick="window.close()">Cerrar</button>
        `);
    }
}

// Modificar CSS 
document.getElementById("especie").addEventListener("change", function () {
    const tarjeta = document.getElementById("tarjeta-mascota");
    const seleccion = this.value;

    if (seleccion === "gato") {
        tarjeta.style.backgroundColor = "#08314A";
        tarjeta.style.border = "3px dashed #0288d1";
        tarjeta.style.backgroundImage = "url(img/gato-cita.png)";

    }
    else if (seleccion === "perro") {
        tarjeta.style.backgroundColor = "#C6A487";
        tarjeta.style.border = "3px solid #f57c00";
        tarjeta.style.backgroundImage = "url(img/perro-cita.png)";
    } else {
        tarjeta.style.backgroundColor = "#fdff8b";
        tarjeta.style.border = "1px solid #000000";
        tarjeta.style.backgroundImage = "none";
    }
});

// Cambiar el Tamaño dinámicamente con eventos MouseOver y MouseOut
function aplicarZoom(activar) {
    const tarjeta = document.getElementById("tarjeta-mascota");
    if (activar) {
        tarjeta.style.transform = "scale(1.05)";
        tarjeta.style.transition = "transform 0.3s ease";
    } else {
        tarjeta.style.transform = "scale(1)";
    }
}

// Función para renderizar los datos en una lista
function mostrarDatosEnPantalla() {
    const lista = document.getElementById("lista-resultados");
    lista.innerHTML = "";

    const datos = [
        `Mascota: ${document.getElementById("mascot-name").value}`,
        `Dueño: ${document.getElementById("owner-name").value}`,
        `Especie: ${document.getElementById("especie").value}`,
        `Fecha: ${document.getElementById("date").value}`
    ];

    datos.forEach(dato => {
        const li = document.createElement("li");
        li.textContent = dato;
        lista.appendChild(li);
    });
}
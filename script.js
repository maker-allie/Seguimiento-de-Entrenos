// Recuperar entrenos del almacenamiento local
let entrenos = JSON.parse(localStorage.getItem("entrenos")) || [];

const form = document.getElementById("entreno-form");
const tabla = document.getElementById("tabla-entrenos");
const totalMinutosEl = document.getElementById("total-minutos");
const promedioEl = document.getElementById("promedio");

// renderizar tabla de entrenos
function renderEntrenos() {
    tabla.innerHTML = "";
    let total= 0;

    entrenos.forEach((entreno, index) => {
        total += entreno.duracion;

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${entreno.fecha}</td>
            <td>${entreno.tipo}</td>
            <td>${entreno.duracion} min</td>
            <td><button type="button" onclick="borrarEntreno(${index})">Borrar</button></td>
        `;
        tabla.appendChild(row);
});

//Actualizar estadísticas
totalMinutosEl.textContent = total;
promedioEl.textContent = entrenos.length > 0
   ? Math.round(total / entrenos.length)
   : 0;

   //Guardar entrenos en almacenamiento local
   localStorage.setItem("entrenos", JSON.stringify(entrenos));
}

//agregar entreno
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fecha = document.getElementById("fecha").value;
    const tipo = document.getElementById("tipo").value;
    const duracion = parseInt(document.getElementById("duracion").value);

    entrenos.push({ fecha, tipo, duracion});
    renderEntrenos();
    form.reset();
});

//Borrar entreno 
function borrarEntreno(index) {
    entrenos.splice(index, 1);
    renderEntrenos();
}

//Inicial 
renderEntrenos();
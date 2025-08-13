const d = document;
let nombreCli = d.querySelector("#nombre");
let nombrePro = d.querySelector("#nombrePro");
let precioPro = d.querySelector("#precioPro");
let imagenPro = d.querySelector("#imagenPro");
let descripcionPro = d.querySelector("#descripcionPro");
let btnGuardar = d.querySelector(".btnGuardar");
let tabla = d.querySelector(".table > tbody");

let editando = false;
let indexEditar = null;

btnGuardar.addEventListener("click", () => {
    if (editando) {
        actualizarProducto();
    } else {
        ValidarDatos();
    }
    mostrarDatos();
});

d.addEventListener("DOMContentLoaded", () => {
    mostrarDatos();
});

// Delegación de eventos para eliminar y editar
tabla.addEventListener("click", (e) => {
    const fila = e.target.closest("tr");
    const index = fila.rowIndex - 1;

    if (e.target.classList.contains("btn-eliminar")) {
        eliminarProducto(index);
    }

    if (e.target.classList.contains("btn-editar")) {
        cargarDatosParaEditar(index);
    }
});

function ValidarDatos() {
    let producto;
    if (nombreCli.value && nombrePro.value && precioPro.value && descripcionPro.value && imagenPro.value) {
        producto = {
            nombreCli: nombreCli.value,
            nombre: nombrePro.value,
            precio: precioPro.value,
            imagen: imagenPro.value,
            descripcion: descripcionPro.value
        };
        guardarDatos(producto);
    } else {
        alert("Todos los campos son obligatorios");
        return;
    }

    limpiarFormulario();
}

function guardarDatos(pro) {
    let productos = JSON.parse(localStorage.getItem("productos")) || [];
    productos.push(pro);
    localStorage.setItem("productos", JSON.stringify(productos));
    alert("Producto guardado con éxito");
}

function mostrarDatos() {
    let productos = JSON.parse(localStorage.getItem("productos")) || [];
    tabla.innerHTML = "";

    productos.forEach((producto, i) => {
        let fila = d.createElement("tr");
        fila.innerHTML = `
            <td>${i + 1}</td>
            <td>${producto.nombreCli}</td>
            <td>${producto.nombre}</td>
            <td>${producto.precio}</td>
            <td>${producto.descripcion}</td>
            <td><img src="${producto.imagen}" width="50%"></td>
            <td>
                <span class="btn-editar btn btn-warning">🗒️</span>
                <span class="btn-eliminar btn btn-danger">❎</span>
            </td>
        `;
        tabla.appendChild(fila);
    });
}

function eliminarProducto(index) {
    let productos = JSON.parse(localStorage.getItem("productos")) || [];
    if (confirm("¿Estás segura de que deseas eliminar este producto?")) {
        productos.splice(index, 1);
        localStorage.setItem("productos", JSON.stringify(productos));
        mostrarDatos();
    }
}

function cargarDatosParaEditar(index) {
    let productos = JSON.parse(localStorage.getItem("productos")) || [];
    let producto = productos[index];

    nombreCli.value = producto.nombreCli;
    nombrePro.value = producto.nombre;
    precioPro.value = producto.precio;
    imagenPro.value = producto.imagen;
    descripcionPro.value = producto.descripcion;

    editando = true;
    indexEditar = index;
    btnGuardar.textContent = "Actualizar Producto";
}

function actualizarProducto() {
    let productos = JSON.parse(localStorage.getItem("productos")) || [];

    productos[indexEditar] = {
        nombreCli: nombreCli.value,
        nombre: nombrePro.value,
        precio: precioPro.value,
        imagen: imagenPro.value,
        descripcion: descripcionPro.value
    };

    localStorage.setItem("productos", JSON.stringify(productos));
    alert("Producto actualizado con éxito");

    limpiarFormulario();
    editando = false;
    indexEditar = null;
    btnGuardar.textContent = "Guardar Producto";
}

function limpiarFormulario() {
    nombreCli.value = "";
    nombrePro.value = "";
    precioPro.value = "";
    imagenPro.value = "";
    descripcionPro.value = "";
}

const buscador = d.querySelector("#buscador");

buscador.addEventListener("input", () => {
    let texto = buscador.value.toLowerCase();
    let filas = tabla.querySelectorAll("tr");

    filas.forEach(fila => {
        let contenidoFila = fila.textContent.toLowerCase();
        fila.style.display = contenidoFila.includes(texto) ? "" : "none";
    });
});

const btnPDF = d.querySelector("#btn-pdf");

btnPDF.addEventListener("click", () => {
    const tablaOriginal = d.querySelector(".table").parentElement.innerHTML;

    const ventana = window.open('', '', 'width=800,height=600');
    ventana.document.write(`
        <html>
            <head>
                <title>Productos</title>
                <style>
                    body { font-family: Arial; padding: 20px; }
                    table { width: 100%; border-collapse: collapse; }
                    th, td { border: 1px solid #000; padding: 8px; text-align: center; }
                    img { max-width: 100px; }
                </style>
            </head>
            <body>
                <h2>Lista de Productos</h2>
                <table>${d.querySelector(".table").innerHTML}</table>
            </body>
        </html>
    `);
    ventana.document.close();
    ventana.focus();
    ventana.print();
    ventana.close();
});


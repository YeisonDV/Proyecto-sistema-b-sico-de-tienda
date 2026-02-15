// API Base URL
const API_BASE = 'http://localhost:3000/api';

// Elementos del DOM
const formProducto = document.getElementById('formProducto');
const tbodyProductos = document.getElementById('tbodyProductos');
const modalEditar = document.getElementById('modalEditar');
const formEditar = document.getElementById('formEditar');
const closeBtn = document.querySelector('.close');
const alertaDiv = document.getElementById('alerta');

// Event listeners
document.addEventListener('DOMContentLoaded', cargarProductos);
formProducto.addEventListener('submit', agregarProducto);
formEditar.addEventListener('submit', guardarCambios);
closeBtn.addEventListener('click', cerrarModal);

// Cargar productos
async function cargarProductos() {
  try {
    const respuesta = await fetch(`${API_BASE}/productos`);
    const productos = await respuesta.json();
    mostrarProductos(productos);
  } catch (error) {
    mostrarAlerta('Error al cargar productos', 'error');
  }
}

// Mostrar productos en tabla
function mostrarProductos(productos) {
  tbodyProductos.innerHTML = '';

  if (productos.length === 0) {
    tbodyProductos.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 2rem;">No hay productos registrados</td></tr>';
    return;
  }

  productos.forEach(producto => {
    const fila = document.createElement('tr');
    fila.innerHTML = `
      <td>${producto.id}</td>
      <td>${producto.nombre}</td>
      <td>$${producto.precio.toFixed(2)}</td>
      <td>${producto.cantidad}</td>
      <td>
        <button class="btn btn-edit" onclick="abrirModalEditar(${producto.id})">Editar</button>
        <button class="btn btn-danger" onclick="eliminarProducto(${producto.id})">Eliminar</button>
      </td>
    `;
    tbodyProductos.appendChild(fila);
  });
}

// Agregar nuevo producto
async function agregarProducto(e) {
  e.preventDefault();

  const nombre = document.getElementById('nombre').value.trim();
  const precio = parseFloat(document.getElementById('precio').value);
  const cantidad = parseInt(document.getElementById('cantidad').value);

  // Validaciones
  if (!nombre || precio <= 0 || cantidad < 0) {
    mostrarAlerta('Por favor completa todos los campos correctamente', 'error');
    return;
  }

  try {
    const respuesta = await fetch(`${API_BASE}/productos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ nombre, precio, cantidad })
    });

    const data = await respuesta.json();

    if (!respuesta.ok) {
      mostrarAlerta(data.error || 'Error al crear producto', 'error');
      return;
    }

    mostrarAlerta('✓ Producto creado correctamente', 'exito');
    formProducto.reset();
    cargarProductos();
  } catch (error) {
    mostrarAlerta('Error al crear producto', 'error');
  }
}

// Abrir modal de edición
async function abrirModalEditar(id) {
  try {
    const respuesta = await fetch(`${API_BASE}/productos/${id}`);
    const producto = await respuesta.json();

    document.getElementById('editarId').value = producto.id;
    document.getElementById('editarNombre').value = producto.nombre;
    document.getElementById('editarPrecio').value = producto.precio;
    document.getElementById('editarCantidad').value = producto.cantidad;

    modalEditar.classList.add('show');
  } catch (error) {
    mostrarAlerta('Error al cargar producto', 'error');
  }
}

// Cerrar modal
function cerrarModal() {
  modalEditar.classList.remove('show');
}

// Guardar cambios
async function guardarCambios(e) {
  e.preventDefault();

  const id = document.getElementById('editarId').value;
  const nombre = document.getElementById('editarNombre').value.trim();
  const precio = parseFloat(document.getElementById('editarPrecio').value);
  const cantidad = parseInt(document.getElementById('editarCantidad').value);

  if (!nombre || precio <= 0 || cantidad < 0) {
    mostrarAlerta('Por favor completa todos los campos correctamente', 'error');
    return;
  }

  try {
    const respuesta = await fetch(`${API_BASE}/productos/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ nombre, precio, cantidad })
    });

    const data = await respuesta.json();

    if (!respuesta.ok) {
      mostrarAlerta(data.error || 'Error al actualizar', 'error');
      return;
    }

    mostrarAlerta('✓ Producto actualizado correctamente', 'exito');
    cerrarModal();
    cargarProductos();
  } catch (error) {
    mostrarAlerta('Error al actualizar producto', 'error');
  }
}

// Eliminar producto
async function eliminarProducto(id) {
  if (!confirm('¿Estás seguro de que deseas eliminar este producto?')) {
    return;
  }

  try {
    const respuesta = await fetch(`${API_BASE}/productos/${id}`, {
      method: 'DELETE'
    });

    const data = await respuesta.json();

    if (!respuesta.ok) {
      mostrarAlerta(data.error || 'Error al eliminar', 'error');
      return;
    }

    mostrarAlerta('✓ Producto eliminado correctamente', 'exito');
    cargarProductos();
  } catch (error) {
    mostrarAlerta('Error al eliminar producto', 'error');
  }
}

// Mostrar alerta
function mostrarAlerta(mensaje, tipo) {
  alertaDiv.textContent = mensaje;
  alertaDiv.className = `alerta ${tipo} show`;

  setTimeout(() => {
    alertaDiv.classList.remove('show');
  }, 3500);
}

// Cerrar modal al hacer clic fuera
window.addEventListener('click', (e) => {
  if (e.target === modalEditar) {
    cerrarModal();
  }
});

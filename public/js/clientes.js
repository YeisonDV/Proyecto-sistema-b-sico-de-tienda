// API Base URL
const API_BASE = 'http://localhost:3000/api';

// Elementos del DOM
const formCliente = document.getElementById('formCliente');
const tbodyClientes = document.getElementById('tbodyClientes');
const modalEditarCliente = document.getElementById('modalEditarCliente');
const formEditarCliente = document.getElementById('formEditarCliente');
const closeBtn = document.querySelector('.close');
const alertaDiv = document.getElementById('alerta');

// Event listeners
document.addEventListener('DOMContentLoaded', cargarClientes);
formCliente.addEventListener('submit', agregarCliente);
formEditarCliente.addEventListener('submit', guardarCambiosCliente);
closeBtn.addEventListener('click', cerrarModal);

// Cargar clientes
async function cargarClientes() {
  try {
    const respuesta = await fetch(`${API_BASE}/clientes`);
    const clientes = await respuesta.json();
    mostrarClientes(clientes);
  } catch (error) {
    mostrarAlerta('Error al cargar clientes', 'error');
  }
}

// Mostrar clientes en tabla
function mostrarClientes(clientes) {
  tbodyClientes.innerHTML = '';

  if (clientes.length === 0) {
    tbodyClientes.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 2rem;">No hay clientes registrados</td></tr>';
    return;
  }

  clientes.forEach(cliente => {
    const fila = document.createElement('tr');
    fila.innerHTML = `
      <td>${cliente.id}</td>
      <td>${cliente.nombre}</td>
      <td>${cliente.email}</td>
      <td>${cliente.telefono}</td>
      <td>
        <button class="btn btn-edit" onclick="abrirModalEditar(${cliente.id})">Editar</button>
        <button class="btn btn-danger" onclick="eliminarCliente(${cliente.id})">Eliminar</button>
      </td>
    `;
    tbodyClientes.appendChild(fila);
  });
}

// Agregar nuevo cliente
async function agregarCliente(e) {
  e.preventDefault();

  const nombre = document.getElementById('nombreCliente').value.trim();
  const email = document.getElementById('emailCliente').value.trim();
  const telefono = document.getElementById('telefonoCliente').value.trim();

  // Validaciones
  if (!nombre || !email || !telefono) {
    mostrarAlerta('Por favor completa todos los campos', 'error');
    return;
  }

  // Validación de email
  if (!validarEmail(email)) {
    mostrarAlerta('Por favor ingresa un email válido', 'error');
    return;
  }

  try {
    const respuesta = await fetch(`${API_BASE}/clientes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ nombre, email, telefono })
    });

    const data = await respuesta.json();

    if (!respuesta.ok) {
      mostrarAlerta(data.error || 'Error al crear cliente', 'error');
      return;
    }

    mostrarAlerta('✓ Cliente registrado correctamente', 'exito');
    formCliente.reset();
    cargarClientes();
  } catch (error) {
    mostrarAlerta('Error al crear cliente', 'error');
  }
}

// Abrir modal de edición
async function abrirModalEditar(id) {
  try {
    const respuesta = await fetch(`${API_BASE}/clientes/${id}`);
    const cliente = await respuesta.json();

    document.getElementById('editarClienteId').value = cliente.id;
    document.getElementById('editarNombreCliente').value = cliente.nombre;
    document.getElementById('editarEmailCliente').value = cliente.email;
    document.getElementById('editarTelefonoCliente').value = cliente.telefono;

    modalEditarCliente.classList.add('show');
  } catch (error) {
    mostrarAlerta('Error al cargar cliente', 'error');
  }
}

// Cerrar modal
function cerrarModal() {
  modalEditarCliente.classList.remove('show');
}

// Guardar cambios de cliente
async function guardarCambiosCliente(e) {
  e.preventDefault();

  const id = document.getElementById('editarClienteId').value;
  const nombre = document.getElementById('editarNombreCliente').value.trim();
  const email = document.getElementById('editarEmailCliente').value.trim();
  const telefono = document.getElementById('editarTelefonoCliente').value.trim();

  if (!nombre || !email || !telefono) {
    mostrarAlerta('Por favor completa todos los campos', 'error');
    return;
  }

  if (!validarEmail(email)) {
    mostrarAlerta('Por favor ingresa un email válido', 'error');
    return;
  }

  try {
    const respuesta = await fetch(`${API_BASE}/clientes/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ nombre, email, telefono })
    });

    const data = await respuesta.json();

    if (!respuesta.ok) {
      mostrarAlerta(data.error || 'Error al actualizar', 'error');
      return;
    }

    mostrarAlerta('✓ Cliente actualizado correctamente', 'exito');
    cerrarModal();
    cargarClientes();
  } catch (error) {
    mostrarAlerta('Error al actualizar cliente', 'error');
  }
}

// Eliminar cliente
async function eliminarCliente(id) {
  if (!confirm('¿Estás seguro de que deseas eliminar este cliente?')) {
    return;
  }

  try {
    const respuesta = await fetch(`${API_BASE}/clientes/${id}`, {
      method: 'DELETE'
    });

    const data = await respuesta.json();

    if (!respuesta.ok) {
      mostrarAlerta(data.error || 'Error al eliminar', 'error');
      return;
    }

    mostrarAlerta('✓ Cliente eliminado correctamente', 'exito');
    cargarClientes();
  } catch (error) {
    mostrarAlerta('Error al eliminar cliente', 'error');
  }
}

// Validar email
function validarEmail(email) {
  const regex = /^[^@]+@[^@]+\.[^@]+$/;
  return regex.test(email);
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
  if (e.target === modalEditarCliente) {
    cerrarModal();
  }
});

// API Base URL
const API_BASE = 'http://localhost:3000/api';

// Elementos del DOM
const formInventario = document.getElementById('formInventario');
const productoSelect = document.getElementById('productoSelect');
const tbodyInventario = document.getElementById('tbodyInventario');
const modalConfirmar = document.getElementById('modalConfirmar');
const btnConfirmar = document.getElementById('btnConfirmar');
const btnCancelar = document.getElementById('btnCancelar');
const alertaDiv = document.getElementById('alerta');

let operacionEnCurso = null;

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
  cargarInventario();
  cargarProductosSelect();
});

formInventario.addEventListener('submit', confirmarOperacion);
btnConfirmar.addEventListener('click', ejecutarOperacion);
btnCancelar.addEventListener('click', cerrarModalConfirmar);

// Cargar inventario
async function cargarInventario() {
  try {
    const respuesta = await fetch(`${API_BASE}/inventario`);
    const inventario = await respuesta.json();
    mostrarInventario(inventario);
  } catch (error) {
    mostrarAlerta('Error al cargar inventario', 'error');
  }
}

// Cargar productos en select
async function cargarProductosSelect() {
  try {
    const respuesta = await fetch(`${API_BASE}/productos`);
    const productos = await respuesta.json();

    productoSelect.innerHTML = '<option value="">Elige un producto</option>';
    productos.forEach(producto => {
      const opcion = document.createElement('option');
      opcion.value = producto.id;
      opcion.textContent = `${producto.nombre} (Disponible: ${producto.cantidad})`;
      productoSelect.appendChild(opcion);
    });
  } catch (error) {
    mostrarAlerta('Error al cargar productos', 'error');
  }
}

// Mostrar inventario en tabla
function mostrarInventario(inventario) {
  tbodyInventario.innerHTML = '';

  if (inventario.length === 0) {
    tbodyInventario.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 2rem;">No hay productos</td></tr>';
    return;
  }

  inventario.forEach(item => {
    const fila = document.createElement('tr');
    let estado = '';
    let badge = '';

    if (item.cantidad === 0) {
      estado = 'Sin Stock';
      badge = 'sin-stock';
    } else if (item.cantidad <= 10) {
      estado = 'Bajo';
      badge = 'bajo';
    } else {
      estado = 'Normal';
      badge = 'normal';
    }

    fila.innerHTML = `
      <td>${item.id}</td>
      <td>${item.nombre}</td>
      <td>$${item.precio.toFixed(2)}</td>
      <td>${item.cantidad}</td>
      <td><span class="estado-badge ${badge}">${estado}</span></td>
      <td>
        <button class="btn btn-success" onclick="abrirActualizacion(${item.id})">Actualizar</button>
      </td>
    `;
    tbodyInventario.appendChild(fila);
  });
}

// Abrir actualización (preparar datos)
function abrirActualizacion(id) {
  productoSelect.value = id;
  document.getElementById('cantidadInventario').value = '';
  document.getElementById('cantidadInventario').focus();
}

// Confirmar operación
function confirmarOperacion(e) {
  e.preventDefault();

  const idProducto = document.getElementById('productoSelect').value;
  const cantidad = parseInt(document.getElementById('cantidadInventario').value);
  const operacion = document.getElementById('operacion').value;

  if (!idProducto || isNaN(cantidad) || cantidad < 0) {
    mostrarAlerta('Por favor completa todos los campos correctamente', 'error');
    return;
  }

  // Obtener nombre del producto
  const opcion = productoSelect.options[productoSelect.selectedIndex];
  const nombreProducto = opcion.textContent.split('(')[0].trim();

  let mensaje = '';
  if (operacion === 'sumar') {
    mensaje = `¿Deseas sumar ${cantidad} unidades a "${nombreProducto}"?`;
  } else if (operacion === 'restar') {
    mensaje = `¿Deseas restar ${cantidad} unidades de "${nombreProducto}"?`;
  } else {
    mensaje = `¿Deseas establecer ${cantidad} unidades en "${nombreProducto}"?`;
  }

  document.getElementById('mensajeConfirmar').textContent = mensaje;
  operacionEnCurso = { idProducto, cantidad, operacion };
  modalConfirmar.classList.add('show');
}

// Ejecutar operación confirmada
async function ejecutarOperacion() {
  const { idProducto, cantidad, operacion } = operacionEnCurso;

  // Validación especial para restar
  if (operacion === 'restar') {
    try {
      const respuesta = await fetch(`${API_BASE}/productos/${idProducto}`);
      const producto = await respuesta.json();

      if (cantidad > producto.cantidad) {
        mostrarAlerta(`No hay suficiente inventario. Disponible: ${producto.cantidad}`, 'error');
        cerrarModalConfirmar();
        return;
      }
    } catch (error) {
      mostrarAlerta('Error al validar cantidad', 'error');
      return;
    }
  }

  try {
    const respuesta = await fetch(`${API_BASE}/inventario/${idProducto}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ cantidad, operacion })
    });

    const data = await respuesta.json();

    if (!respuesta.ok) {
      mostrarAlerta(data.error || 'Error al actualizar inventario', 'error');
      cerrarModalConfirmar();
      return;
    }

    mostrarAlerta(`✓ ${data.mensaje}`, 'exito');
    cerrarModalConfirmar();
    formInventario.reset();
    cargarInventario();
    cargarProductosSelect();
  } catch (error) {
    mostrarAlerta('Error al actualizar inventario', 'error');
    cerrarModalConfirmar();
  }
}

// Cerrar modal de confirmación
function cerrarModalConfirmar() {
  modalConfirmar.classList.remove('show');
  operacionEnCurso = null;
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
  if (e.target === modalConfirmar) {
    cerrarModalConfirmar();
  }
});

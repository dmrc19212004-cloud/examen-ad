const API_URL = 'http://localhost:3000/api';

const form = document.getElementById('pais-form');
const formTitulo = document.getElementById('form-titulo');
const paisIdInput = document.getElementById('pais-id');
const nombreInput = document.getElementById('nombre');
const codigoIsoInput = document.getElementById('codigo_iso');
const capitalInput = document.getElementById('capital');
const regionInput = document.getElementById('region');
const monedaInput = document.getElementById('moneda');
const activoViajesInput = document.getElementById('activo_viajes');

const btnGuardar = document.getElementById('btn-guardar');
const btnCancelar = document.getElementById('btn-cancelar');
const btnRefrescar = document.getElementById('btn-refrescar');
const tablaPaises = document.getElementById('tabla-paises');
const alertaSistema = document.getElementById('alerta-sistema');
const erroresValidacion = document.getElementById('errores-validacion');
const estadoApi = document.getElementById('estado-api');

function mostrarAlerta(mensaje, tipo = 'error') {
  alertaSistema.textContent = mensaje;
  alertaSistema.className = `alert alert-${tipo === 'success' ? 'success' : 'error'}`;
}

function ocultarAlerta() {
  alertaSistema.className = 'alert hidden';
  alertaSistema.textContent = '';
}

function mostrarErroresJoi(detalles = []) {
  if (!detalles.length) {
    erroresValidacion.className = 'validation-box hidden';
    erroresValidacion.innerHTML = '';
    return;
  }
  erroresValidacion.innerHTML = `<strong>Corrige los siguientes datos:</strong><ul>${detalles
    .map((d) => `<li>${d}</li>`)
    .join('')}</ul>`;
  erroresValidacion.className = 'validation-box';
}

function limpiarFormulario() {
  paisIdInput.value = '';
  form.reset();
  activoViajesInput.checked = true;
  formTitulo.textContent = 'Agregar país';
  btnGuardar.textContent = 'Guardar país';
  btnCancelar.classList.add('hidden');
  mostrarErroresJoi([]);
}

async function verificarSalud() {
  try {
    const resp = await fetch(`${API_URL}/salud`);
    const data = await resp.json();
    if (resp.ok && data.base_datos === 'conectada') {
      estadoApi.textContent = 'API y MySQL: OK';
      estadoApi.className = 'badge badge-ok';
    } else {
      estadoApi.textContent = `API: ${resp.status} (MySQL sin conexión)`;
      estadoApi.className = 'badge badge-err';
      mostrarAlerta(data.error || 'El backend reporta problemas con la base de datos.', 'error');
    }
  } catch (err) {
    estadoApi.textContent = 'Backend no disponible';
    estadoApi.className = 'badge badge-err';
    mostrarAlerta('No se puede conectar con el backend en http://localhost:3000.', 'error');
  }
}

async function cargarPaises() {
  await verificarSalud();
  try {
    const resp = await fetch(`${API_URL}/pais`);
    const data = await resp.json();

    if (!resp.ok) {
      mostrarAlerta(data.error || `Error ${resp.status} al cargar países.`, 'error');
      tablaPaises.innerHTML = `<tr><td colspan="8" class="empty-row">No se pudieron cargar los países (${resp.status}).</td></tr>`;
      return;
    }

    ocultarAlerta();
    if (!Array.isArray(data) || data.length === 0) {
      tablaPaises.innerHTML = `<tr><td colspan="8" class="empty-row">No hay países registrados.</td></tr>`;
      return;
    }

    tablaPaises.innerHTML = data
      .map(
        (pais) => `
      <tr>
        <td>${pais.id}</td>
        <td>${pais.nombre}</td>
        <td>${pais.codigo_iso}</td>
        <td>${pais.capital}</td>
        <td>${pais.region}</td>
        <td>${pais.moneda}</td>
        <td>${pais.activo_viajes ? 'Activo' : 'Inactivo'}</td>
        <td>
          <button class="btn btn-edit" onclick="prepararEdicion(${pais.id})">Editar</button>
          <button class="btn btn-delete" onclick="eliminarPais(${pais.id}, '${pais.nombre.replace(/'/g, "\\'")}')">Eliminar</button>
        </td>
      </tr>
    `
      )
      .join('');
  } catch (err) {
    mostrarAlerta('Error de red al consultar GET /api/pais. Verifica que el backend esté encendido.', 'error');
    tablaPaises.innerHTML = `<tr><td colspan="8" class="empty-row">Sin conexión con el servidor.</td></tr>`;
  }
}

window.prepararEdicion = async function (id) {
  mostrarErroresJoi([]);
  try {
    const resp = await fetch(`${API_URL}/pais/${id}`);
    const pais = await resp.json();
    if (!resp.ok) {
      mostrarAlerta(pais.error || 'No se pudo obtener el país.', 'error');
      return;
    }

    paisIdInput.value = pais.id;
    nombreInput.value = pais.nombre;
    codigoIsoInput.value = pais.codigo_iso;
    capitalInput.value = pais.capital;
    regionInput.value = pais.region;
    monedaInput.value = pais.moneda;
    activoViajesInput.checked = Boolean(pais.activo_viajes);

    formTitulo.textContent = `Editar país #${pais.id}`;
    btnGuardar.textContent = 'Actualizar país';
    btnCancelar.classList.remove('hidden');
  } catch (err) {
    mostrarAlerta('Error al cargar los datos del país para editar.', 'error');
  }
};

window.eliminarPais = async function (id, nombre) {
  const confirmar = window.confirm(`¿Seguro que deseas eliminar "${nombre}"?`);
  if (!confirmar) return;

  try {
    const resp = await fetch(`${API_URL}/pais/${id}`, { method: 'DELETE' });
    const data = await resp.json();
    if (!resp.ok) {
      mostrarAlerta(data.error || 'No se pudo eliminar el país.', 'error');
      return;
    }
    mostrarAlerta(`País "${nombre}" eliminado correctamente.`, 'success');
    await cargarPaises();
  } catch (err) {
    mostrarAlerta('Error de conexión al intentar eliminar el país.', 'error');
  }
};

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  mostrarErroresJoi([]);

  const payload = {
    nombre: nombreInput.value.trim(),
    codigo_iso: codigoIsoInput.value.trim().toUpperCase(),
    capital: capitalInput.value.trim(),
    region: regionInput.value.trim(),
    moneda: monedaInput.value.trim(),
    activo_viajes: activoViajesInput.checked
  };

  const id = paisIdInput.value;
  const esEdicion = Boolean(id);
  const url = esEdicion ? `${API_URL}/pais/${id}` : `${API_URL}/pais`;
  const metodo = esEdicion ? 'PUT' : 'POST';

  try {
    const resp = await fetch(url, {
      method: metodo,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await resp.json();

    if (resp.status === 400) {
      mostrarErroresJoi(data.detalles || [data.error || 'Datos inválidos']);
      return;
    }

    if (!resp.ok) {
      mostrarAlerta(data.error || `Error ${resp.status} al guardar el país.`, 'error');
      return;
    }

    mostrarAlerta(
      esEdicion ? `País "${data.nombre}" actualizado.` : `País "${data.nombre}" creado.`,
      'success'
    );
    limpiarFormulario();
    await cargarPaises();
  } catch (err) {
    mostrarAlerta('No se pudo comunicar con el backend al guardar.', 'error');
  }
});

btnCancelar.addEventListener('click', limpiarFormulario);
btnRefrescar.addEventListener('click', cargarPaises);

cargarPaises();
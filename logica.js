// Obtener referencias a los elementos del DOM
const permisoInput = document.getElementById('permisoInput');
const propietario = document.getElementById('propietario');
const grupo = document.getElementById('grupo');
const otros = document.getElementById('otros');
const permisoSimbolico = document.getElementById('permisoSimbolico');
const comando = document.getElementById('comando');

// Mapeo de dígitos octales a símbolos rwx
const simbolos = {
    '7': 'rwx', '6': 'rw-', '5': 'r-x', '4': 'r--',
    '3': '-wx', '2': '-w-', '1': '--x', '0': '---'
};

// Actualiza la representación simbólica y el comando
function actualizarSimbolicoYComando(p, g, o) {
    const simbolico = simbolos[p] + simbolos[g] + simbolos[o];
    permisoSimbolico.textContent = simbolico;
    comando.textContent = `chmod ${p+g+o} archivo`;
}

// Se dispara cuando el usuario escribe en el campo octal
function actualizarDesdeInput() {
    let valor = permisoInput.value.trim();

    // 1. Filtrar: solo dígitos del 0 al 7 (el resto se eliminan)
    valor = valor.replace(/[^0-7]/g, '');

    // 2. Limitar a 3 caracteres
    if (valor.length > 3) {
        valor = valor.slice(0, 3);
    }

    // 3. Actualizar el input con el valor filtrado
    permisoInput.value = valor;

    // 4. Si tiene exactamente 3 dígitos, actualizar selects y representaciones
    if (/^[0-7]{3}$/.test(valor)) {
        const [p, g, o] = valor.split('');
        propietario.value = p;
        grupo.value = g;
        otros.value = o;
        actualizarSimbolicoYComando(p, g, o);
    } else {
        // Si no es válido (menos de 3 dígitos), mantener los últimos valores válidos
        const pActual = propietario.value;
        const gActual = grupo.value;
        const oActual = otros.value;
        actualizarSimbolicoYComando(pActual, gActual, oActual);
    }
}

// Se dispara cuando se cambia cualquier select
function actualizarDesdeSelects() {
    const p = propietario.value;
    const g = grupo.value;
    const o = otros.value;

    permisoInput.value = p + g + o;
    actualizarSimbolicoYComando(p, g, o);
}

// Asignar eventos
permisoInput.addEventListener('input', actualizarDesdeInput);
propietario.addEventListener('change', actualizarDesdeSelects);
grupo.addEventListener('change', actualizarDesdeSelects);
otros.addEventListener('change', actualizarDesdeSelects);

// Inicializar con 777
permisoInput.value = '777';
actualizarDesdeInput();
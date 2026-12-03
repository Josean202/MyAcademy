/* jshint esversion: 11, browser: true, globalstrict: true */
'use strict';
// Datos locales: los ejemplos iniciales se crean una sola vez.
const $ = id => document.getElementById(id);
const key = 'myacademy-v1';
const fechaLocal = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const inicial = { cursos: ['Matemáticas', 'Español', 'Historia', 'Inglés'], actividades: [{ id: 'demo1', titulo: 'Repasar para el examen', tipo: 'Examen', curso: 'Matemáticas', fecha: fechaLocal(), detalle: 'Actividad de ejemplo', completa: false }, { id: 'demo2', titulo: 'Entregar investigación', tipo: 'Tarea', curso: 'Español', fecha: fechaLocal(), detalle: 'Actividad de ejemplo', completa: true }] };
let datos;
try {
    datos = JSON.parse(localStorage.getItem(key)) || inicial;
}
catch {
    datos = inicial;
}
function guardar() { try {
    localStorage.setItem(key, JSON.stringify(datos));
    return true;
}
catch {
    return false;
} }
function nodo(tag, txt, clase) { const e = document.createElement(tag); e.textContent = txt; if (clase)
    e.className = clase; return e; }
function mostrar(dest, items, editar = false) { dest.replaceChildren(); if (!items.length) {
    dest.append(nodo('p', 'No hay actividades para mostrar.'));
    return;
} items.forEach(a => { const card = nodo('article', '', 'actividad' + (a.completa ? ' completa' : '')); card.append(nodo('h3', a.titulo), nodo('p', `${a.tipo} · ${a.curso} · ${a.fecha}`), nodo('p', a.completa ? 'Completada' : 'Pendiente')); if (a.detalle)
    card.append(nodo('p', a.detalle)); if (editar) {
    const b = nodo('button', a.completa ? 'Marcar pendiente' : 'Completar');
    b.type = 'button';
    b.onclick = () => { a.completa = !a.completa; if (!guardar())
        alert('No se pudo guardar en este navegador.'); listar(); };
    const del = nodo('button', 'Eliminar');
    del.type = 'button';
    del.onclick = () => { if (confirm('¿Eliminar esta actividad?')) {
        datos.actividades = datos.actividades.filter(x => x.id !== a.id);
        if (!guardar())
            alert('No se pudo guardar.');
        listar();
    } };
    card.append(b, del);
} dest.append(card); }); }
function listar() { const f = $('filtro').value; mostrar($('lista'), datos.actividades.filter(a => f === 'todas' || a.completa === (f === 'completa')), true); }
if ($('lista')) {
    $('filtro').addEventListener('change', listar);
    listar();
}
if ($('resumen')) {
    [['Cursos', datos.cursos.length], ['Pendientes', datos.actividades.filter(a => !a.completa).length], ['Próximas fechas', new Set(datos.actividades.filter(a => !a.completa && a.fecha >= fechaLocal()).map(a => a.fecha)).size]].forEach(([t, v]) => { const e = nodo('div', ''); e.append(nodo('strong', v), nodo('small', t)); $('resumen').append(e); });
    mostrar($('hoy'), datos.actividades.filter(a => a.fecha === fechaLocal()));
}
function cursos() { const dest = $('cursos'); dest.replaceChildren(); datos.cursos.forEach(c => { const e = nodo('article', '', 'funcion'); e.append(nodo('h3', c), nodo('p', `${datos.actividades.filter(a => a.curso === c && !a.completa).length} actividades pendientes`)); dest.append(e); }); }
if ($('formCurso')) {
    cursos();
    $('formCurso').onsubmit = e => { e.preventDefault(); const n = $('nombreCurso').value.trim(); if (!n || datos.cursos.some(c => c.toLowerCase() === n.toLowerCase())) {
        $('mensajeCurso').textContent = 'Escribe un nombre nuevo y válido.';
        return;
    } datos.cursos.push(n); $('mensajeCurso').textContent = guardar() ? 'Curso guardado.' : 'No se pudo guardar permanentemente.'; e.target.reset(); cursos(); };
}
if ($('formActividad')) {
    datos.cursos.forEach(c => { const o = nodo('option', c); o.value = c; $('curso').append(o); });
    $('fecha').value = fechaLocal();
    $('formActividad').onsubmit = e => { e.preventDefault(); const titulo = $('titulo').value.trim(); if (!titulo) {
        $('mensaje').textContent = 'Escribe un título válido.';
        return;
    } datos.actividades.push({ id: Date.now().toString() + Math.random(), titulo, tipo: $('tipo').value, curso: $('curso').value, fecha: $('fecha').value, detalle: $('detalle').value.trim(), completa: false }); $('mensaje').textContent = guardar() ? 'Actividad guardada. Puedes consultarla en Tareas o Calendario.' : 'No se pudo guardar permanentemente.'; e.target.reset(); $('fecha').value = fechaLocal(); };
}
// Calendario mensual con navegación y selección de fecha.
if ($('calendario')) {
    let mes = new Date();
    mes.setDate(1);
    let elegida = fechaLocal();
  const seleccionarFecha = f => () => {
    elegida = f;
    render();
};
    const render = function () { const y = mes.getFullYear(), m = mes.getMonth(), cal = $('calendario'); $('mes').textContent = mes.toLocaleDateString('es-PR', { month: 'long', year: 'numeric' }); cal.replaceChildren(); ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'].forEach(d => cal.append(nodo('strong', d))); for (let i = 0; i < mes.getDay(); i++)
        cal.append(nodo('span', '')); for (let d = 1; d <= new Date(y, m + 1, 0).getDate(); d++) {
        const f = fechaLocal(new Date(y, m, d)), b = nodo('button', d);
        b.type = 'button';
        b.setAttribute('aria-pressed', String(f === elegida));
        const n = datos.actividades.filter(a => a.fecha === f).length;
        b.setAttribute('aria-label', `${f}, ${n} actividades`);
        if (n)
            b.append(nodo('small', `${n} act.`));
            b.onclick = seleccionarFecha(f);
          
        cal.append(b);
    } ('fechaElegida').textContent = 'Actividades · ' + elegida; mostrar($('eventos'), datos.actividades.filter(a => a.fecha === elegida)); };
    const mover = function (n) { mes.setMonth(mes.getMonth() + n); elegida = fechaLocal(mes); render(); };
    $('anterior').onclick = () => mover(-1);
    $('siguiente').onclick = () => mover(1);
    render();
}

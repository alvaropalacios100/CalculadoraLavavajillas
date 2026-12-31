"use strict";
const MINUTOS_LAVADO = 240;
const actual = document.getElementById('actual');
const objetivo = document.getElementById('objetivo');
const cantidad = document.getElementById('cantidad');
const detalle = document.getElementById('detalle');
const alternativas = document.getElementById('alternativas');
const resultado = document.getElementById('resultado');
const instalar = document.getElementById('instalar');
const ayudaInstalacion = document.getElementById('ayudaInstalacion');
const pad = n => String(n).padStart(2, '0');
const hora = mins => `${pad(Math.floor(((mins % 1440) + 1440) % 1440 / 60))}:${pad(((mins % 60) + 60) % 60)}`;
const minutos = s => { const [h,m] = s.split(':').map(Number); return h*60+m; };
const texto = n => {
  const h = Math.floor(n/60), m = n%60;
  if (!h) return `${m} ${m===1?'minuto':'minutos'}`;
  if (!m) return `${h} ${h===1?'hora':'horas'}`;
  return `${h} ${h===1?'hora':'horas'} y ${m} ${m===1?'minuto':'minutos'}`;
};
function actualizarHora(){
  const d = new Date();
  actual.value = `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  calcular();
}
function calcular(){
  if(!actual.value || !objetivo.value){
    cantidad.textContent = '—';
    detalle.textContent = 'Selecciona ambas horas.';
    alternativas.textContent = '';
    return;
  }
  const dia = document.querySelector('input[name="dia"]:checked').value;
  const ahora = minutos(actual.value);
  const fin = minutos(objetivo.value)+(dia==='manana'?1440:0);
  const retraso = fin-ahora-MINUTOS_LAVADO;
  if (retraso < 0){
    resultado.classList.add('error');
    cantidad.textContent = 'No es posible';
    detalle.textContent = `El programa dura 4 horas. Empezando ahora terminaría ${hora(ahora+240)}${ahora+240>=1440?' de mañana':' de hoy'}. Elige otra hora o día.`;
    alternativas.textContent = '';
    return;
  }
  resultado.classList.remove('error');
  cantidad.textContent = texto(retraso);
  detalle.textContent = `Empezará a las ${hora(fin-240)} y terminará a las ${objetivo.value}${dia==='manana'?' de mañana':' de hoy'}.`;
  const inferior = Math.floor(retraso/60);
  const superior = Math.ceil(retraso/60);
  if(inferior===superior){
    alternativas.textContent = 'Tu retraso ya es un número exacto de horas.';
  } else {
    const finInf = ahora+inferior*60+240;
    const finSup = ahora+superior*60+240;
    alternativas.innerHTML = `Si solo puedes poner horas completas: <strong>${inferior} h</strong> → ${hora(finInf)}${finInf>=1440?' (mañana)':''} · <strong>${superior} h</strong> → ${hora(finSup)}${finSup>=1440?' (mañana)':''}.`;
  }
}
actual.addEventListener('change', calcular);
actual.addEventListener('input', calcular);
objetivo.addEventListener('change', calcular);
objetivo.addEventListener('input', calcular);
document.querySelectorAll('input[name="dia"]').forEach(el => el.addEventListener('change', calcular));
document.getElementById('ahora').addEventListener('click', actualizarHora);
actualizarHora();
// Para los objetivos anteriores a la hora actual, mañana es la selección más útil.
if(minutos(objetivo.value) < minutos(actual.value)){
  document.querySelector('input[value="manana"]').checked = true;
  calcular();
}
let promptInstalacion;
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  promptInstalacion = event;
  instalar.hidden = false;
});
instalar.addEventListener('click', async () => {
  if(!promptInstalacion) return;
  const event = promptInstalacion;
  promptInstalacion = undefined;
  event.prompt();
  const response = await event.userChoice;
  if(response.outcome === 'accepted') instalar.hidden = true;
});
window.addEventListener('appinstalled', () => {
  instalar.hidden = true;
  ayudaInstalacion.textContent = 'Aplicación instalada.';
});
if('serviceWorker' in navigator){
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

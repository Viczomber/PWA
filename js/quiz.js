async function iniciarQuiz() {
  const res = await fetch('./data/preguntas.json');
  const preguntas = await res.json();

  // Seleccionar 5 preguntas aleatorias
  const seleccionadas = [];
  const copia = [...preguntas];
  for (let i = 0; i < 5; i++) {
    const idx = Math.floor(Math.random() * copia.length);
    seleccionadas.push(copia.splice(idx,1)[0]);
  }

  mostrarPreguntas(seleccionadas);
}

function mostrarPreguntas(preguntas) {
  const container = document.getElementById('quiz-container');
  container.innerHTML = '';
  preguntas.forEach((p, i) => {
    const div = document.createElement('div');
    div.innerHTML = `<p>${i+1}. ${p.pregunta}</p>` +
                    p.opciones.map((op,j)=>`<button onclick="verificarRespuesta(${p.respuesta},${j},this)">${op}</button>`).join('');
    container.appendChild(div);
  });
}

function verificarRespuesta(correcta, seleccion, btn) {
  if (correcta === seleccion) {
    btn.style.backgroundColor = 'green';
    if (navigator.vibrate) navigator.vibrate([50,50,50]);
  } else {
    btn.style.backgroundColor = 'red';
    if (navigator.vibrate) navigator.vibrate(200);
  }
}

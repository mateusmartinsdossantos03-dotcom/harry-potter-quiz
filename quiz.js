let personagens = [];
let atual = null;
let pontos = 0;

async function iniciarQuiz() {
  // Chamada para a HP-API (Harry Potter)
  const resposta = await fetch('https://hp-api.onrender.com/api/characters');
  const todos = await resposta.json();

  // Filtra apenas personagens que possuem foto e casa definida
  personagens = todos.filter(p => p.image && p.house);
  proximaRodada();
}

function proximaRodada() {
  document.getElementById('feedback').innerText = '';
  atual = personagens[Math.floor(Math.random() * personagens.length)];

  document.getElementById('jogo').innerHTML = `
    <h2>${atual.name}</h2>
    <img src="${atual.image}" alt="${atual.name}">
    <div class="botoes">
      <button class="Gryffindor" onclick="verificar('Gryffindor')">Grifinória</button>
      <button class="Slytherin" onclick="verificar('Slytherin')">Sonserina</button>
      <button class="Ravenclaw" onclick="verificar('Ravenclaw')">Corvinal</button>
      <button class="Hufflepuff" onclick="verificar('Hufflepuff')">Lufa-Lufa</button>
    </div>
  `;
}

function verificar(casaEscolhida) {
  const feedback = document.getElementById('feedback');
  if (casaEscolhida === atual.house) {
    pontos++;
    document.getElementById('pontos').innerText = pontos;
    feedback.innerText = 'Acertou! +1 ponto';
  } else {
    feedback.innerText = `Errou! A casa correta era ${atual.house}.`;
  }
  setTimeout(proximaRodada, 1500);
}

iniciarQuiz();
// Elementos principais do jogo.
const $ = (seletor) => document.querySelector(seletor);

const cena = $('#scene');
const petalas = [...document.querySelectorAll('.tepal')];
const totalPetalas = petalas.length;

const statusJogo = $('#status');
const progresso = $('#progress');
const musica = $('#music');
const frasePetala = $('#petalPhrase');
const botaoSom = $('#sound');
const telaFinal = $('#ending');
const efeitosSonoros = ['pick', 'pop', 'chime'].map((id) => $(`#${id}`));

// Estado atual da partida.
let petalasRetiradas = 0;
let jogoIniciado = false;
let somLigado = true;
let temporizadoresFinais = [];

const frasesPetalas = ['Me ama…', 'Não me ama…'];

// Pequenos detalhes do cenário são criados quando a página abre.
function criarEstrelas() {
    const ceu = $('#stars');

    for (let i = 0; i < 42; i++) {
        const estrela = document.createElement('i');
        estrela.className = 'star';
        estrela.style.left = `${Math.random() * 100}%`;
        estrela.style.top = `${Math.random() * 65}%`;
        estrela.style.animationDelay = `${Math.random() * 3}s`;
        estrela.style.opacity = 0.35 + Math.random() * 0.65;
        ceu.append(estrela);
    }
}

function criarVegetacao() {
    const gramado = $('#grass');

    for (let i = 0; i < 145; i++) {
        const folha = document.createElement('i');
        folha.className = 'blade';
        folha.style.setProperty('--x', `${Math.random() * 100}%`);
        folha.style.setProperty('--h', `${16 + Math.random() * 72}px`);
        folha.style.setProperty('--r', `${-28 + Math.random() * 56}deg`);
        folha.style.setProperty('--t', `${2.8 + Math.random() * 3.8}s`);
        gramado.append(folha);
    }

    for (let i = 0; i < 34; i++) {
        const flor = document.createElement('i');
        flor.className = 'wildflower';
        flor.style.setProperty('--x', `${Math.random() * 100}%`);
        flor.style.bottom = `${4 + Math.random() * 13}%`;
        flor.style.transform = `scale(${0.55 + Math.random() * 0.9})`;
        gramado.append(flor);
    }

    for (let i = 0; i < 18; i++) {
        const tufo = document.createElement('i');
        tufo.className = 'tuft';
        tufo.style.setProperty('--x', `${Math.random() * 100}%`);
        tufo.style.setProperty('--h', `${22 + Math.random() * 30}px`);
        tufo.style.setProperty('--scale', 0.55 + Math.random() * 0.8);
        gramado.append(tufo);
    }
}

// Atualiza as bolinhas que mostram quantas pétalas ainda faltam.
function atualizarProgresso() {
    progresso.innerHTML = '';

    for (let i = 0; i < totalPetalas; i++) {
        const bolinha = document.createElement('i');
        bolinha.className = 'pip';

        if (i < petalasRetiradas) {
            bolinha.classList.add('done');
        }

        progresso.append(bolinha);
    }
}

// Toca um efeito sonoro, respeitando o botão de som.
function tocarSom(id, volume = 1) {
    if (!somLigado) return;

    const audio = $(`#${id}`);
    if (!audio) return;

    try {
        audio.currentTime = 0;
        audio.volume = volume;
        audio.play().catch(() => {});
    } catch {
        // O navegador pode bloquear o áudio até a primeira interação.
    }
}

function limparTemporizadoresFinais() {
    temporizadoresFinais.forEach((timerId) => clearTimeout(timerId));
    temporizadoresFinais = [];
}

function pararEfeitosSonoros() {
    efeitosSonoros.forEach((audio) => {
        if (!audio) return;

        audio.pause();
        audio.currentTime = 0;
    });
}

function iniciarJogo() {
    if (jogoIniciado) return;

    jogoIniciado = true;

    if (somLigado) {
        musica.volume = 0.27;
        musica.play().catch(() => {});
    }
}

// Mostra a frase correspondente à pétala que acabou de sair.
function mostrarFrase() {
    frasePetala.textContent = frasesPetalas[(petalasRetiradas - 1) % 2];
    frasePetala.classList.remove('show');

    // Reinicia a animação para que ela aconteça em todas as pétalas.
    void frasePetala.offsetWidth;
    frasePetala.classList.add('show');
}

// Retira uma pétala e atualiza o andamento da brincadeira.
function retirarPetala(petala) {
    if (petalasRetiradas >= totalPetalas || petala.classList.contains('removed')) {
        return;
    }

    iniciarJogo();
    petala.classList.add('removed');
    petalasRetiradas++;

    tocarSom('pick', 0.75);

    if (petalasRetiradas % 2 === 0) {
        tocarSom('pop', 0.55);
    }

    atualizarProgresso();

    if (petalasRetiradas < totalPetalas) {
        statusJogo.textContent = '';
        mostrarFrase();
        return;
    }

    statusJogo.textContent = '';
    frasePetala.classList.remove('show');

    limparTemporizadoresFinais();

    const inicioDoFinal = setTimeout(() => {
        tocarSom('chime', 0.8);
        fazerCoracoesFlutuarem();

        const exibicaoDoFinal = setTimeout(() => {
            telaFinal.classList.add('show');
        }, 2350);

        temporizadoresFinais.push(exibicaoDoFinal);
    }, 220);

    temporizadoresFinais.push(inicioDoFinal);
}

// Faz os corações subirem a partir do centro da flor.
function fazerCoracoesFlutuarem() {
    const limitesCena = cena.getBoundingClientRect();
    const limitesFlor = $('.flower-wrap').getBoundingClientRect();

    const centroX = limitesFlor.left + limitesFlor.width / 2 - limitesCena.left;
    const centroY = limitesFlor.top + limitesFlor.height / 2 - limitesCena.top;

    for (let i = 0; i < 17; i++) {
        const coracao = document.createElement('span');
        coracao.className = 'float-heart';
        coracao.textContent = '♥';
        coracao.style.left = `${centroX + (Math.random() - 0.5) * 54}px`;
        coracao.style.top = `${centroY + 8}px`;
        coracao.style.setProperty('--drift', `${(Math.random() - 0.5) * 125}px`);
        coracao.style.setProperty('--rise', `${155 + Math.random() * 190}px`);
        coracao.style.setProperty('--spin', `${(Math.random() - 0.5) * 24}deg`);
        coracao.style.setProperty('--duration', `${1.8 + Math.random() * 0.8}s`);
        coracao.style.fontSize = `${15 + Math.random() * 24}px`;
        coracao.style.animationDelay = `${Math.random() * 0.65}s`;

        cena.append(coracao);
        setTimeout(() => coracao.remove(), 3400);
    }
}

// Volta a flor ao estado inicial.
function reiniciarJogo() {
    limparTemporizadoresFinais();
    pararEfeitosSonoros();

    petalasRetiradas = 0;
    jogoIniciado = false;

    petalas.forEach((petala) => {
        petala.classList.remove('removed');
    });

    document.querySelectorAll('.float-heart').forEach((coracao) => {
        coracao.remove();
    });

    telaFinal.classList.remove('show');
    frasePetala.classList.remove('show');
    frasePetala.textContent = '';
    statusJogo.textContent = 'Retire uma pétala e descubra a resposta.';

    musica.pause();
    musica.currentTime = 0;
    atualizarProgresso();
}

// Cada pétala responde ao clique.
petalas.forEach((petala) => {
    petala.addEventListener('click', () => retirarPetala(petala));
});

// Os botões de recomeçar levam ao mesmo estado inicial.
$('#restart').addEventListener('click', reiniciarJogo);
$('#again').addEventListener('click', reiniciarJogo);

// Atalhos: espaço retira a próxima pétala e R reinicia o jogo.
document.addEventListener('keydown', (evento) => {
    const alvo = evento.target instanceof Element ? evento.target : null;
    const estaEmControle = alvo?.closest('button, a, input, textarea, select, [contenteditable="true"]');

    if (estaEmControle || evento.repeat) return;

    if (evento.code === 'Space') {
        evento.preventDefault();
        const proximaPetala = petalas.find((petala) => !petala.classList.contains('removed'));

        if (proximaPetala) {
            retirarPetala(proximaPetala);
        }
    }

    if (evento.key.toLowerCase() === 'r') {
        reiniciarJogo();
    }
});

// Liga ou desliga a música e os efeitos.
botaoSom.addEventListener('click', () => {
    somLigado = !somLigado;
    botaoSom.textContent = somLigado ? '♫ Som ligado' : '♫ Som desligado';
    botaoSom.setAttribute('aria-pressed', String(somLigado));

    if (!somLigado) {
        musica.pause();
        pararEfeitosSonoros();
        return;
    }

    if (jogoIniciado) {
        musica.play().catch(() => {});
    }
});

// Monta o cenário e desenha o progresso assim que o arquivo é carregado.
criarEstrelas();
criarVegetacao();
atualizarProgresso();

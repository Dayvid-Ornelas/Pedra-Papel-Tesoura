// Seleciona apenas as imagens de opção dentro de cada lado.
// O título de cada lado vive fora desses containers, então nunca é lido como jogada.
const playerOptions = document.querySelectorAll('.player-options img[data-opt]');
const enemyImages = document.querySelectorAll('.enemy-options img[data-opt]');

const vencedorEl = document.querySelector('.vencedor');
const dicaEl = document.querySelector('.dica');
const vitoriasPlayerEl = document.getElementById('vitorias-player');
const vitoriasInimigoEl = document.getElementById('vitorias-inimigo');
const empatesEl = document.getElementById('empates');

const placar = { player: 0, inimigo: 0, empates: 0 };

let playerOpt = '';
let inimigoOpt = '';

function atualizarPlacar() {
    vitoriasPlayerEl.textContent = placar.player;
    vitoriasInimigoEl.textContent = placar.inimigo;
    empatesEl.textContent = placar.empates;
}

function limparSelecao(imagens) {
    imagens.forEach((img) => img.classList.remove('selecionada'));
}

function validarVitoria() {
    if (playerOpt === inimigoOpt) {
        placar.empates++;
        vencedorEl.textContent = 'Empate!';
    } else if (
        (playerOpt === 'pedra' && inimigoOpt === 'tesoura') ||
        (playerOpt === 'papel' && inimigoOpt === 'pedra') ||
        (playerOpt === 'tesoura' && inimigoOpt === 'papel')
    ) {
        placar.player++;
        vencedorEl.textContent = 'Você ganhou!';
    } else {
        placar.inimigo++;
        vencedorEl.textContent = 'O inimigo ganhou.';
    }

    atualizarPlacar();
}

function inimigoJogar() {
    limparSelecao(enemyImages);

    const rand = Math.floor(Math.random() * enemyImages.length);
    const escolhida = enemyImages[rand];

    escolhida.classList.add('selecionada');
    inimigoOpt = escolhida.dataset.opt;
}

function jogar(imgSelecionada) {
    limparSelecao(playerOptions);
    imgSelecionada.classList.add('selecionada');
    playerOpt = imgSelecionada.dataset.opt;

    inimigoJogar();
    validarVitoria();

    dicaEl.hidden = false;
}

playerOptions.forEach((img) => {
    img.addEventListener('click', () => jogar(img));
});

atualizarPlacar();

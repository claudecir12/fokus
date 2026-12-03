const html = document.querySelector('html');
const focoBt = document.querySelector('.app__card-button--foco');
const curtoBt = document.querySelector('.app__card-button--curto');
const longoBt = document.querySelector('.app__card-button--longo');
const banner = document.querySelector('.app__image');
const titulo = document.querySelector('.app__title');
const modoAtual = document.querySelector('#modo-atual');
const botoes = document.querySelectorAll('.app__card-button');
const startPauseBt = document.querySelector('#start-pause');
const musicaFocoInput = document.querySelector('#alternar-musica');

const musica = new Audio('./sons/luna-rise-part-one.mp3');
const somIniciar = new Audio('./sons/play.wav');
const somPausar = new Audio('./sons/pause.mp3');
const somFinalizar = new Audio('./sons/beep.mp3');

musica.loop = true;

const duracaoFoco = 25 * 60;
const duracaoCurto = 5 * 60;
const duracaoLongo = 15 * 60;

let tempoDecorridoEmSegundos = 5;
let intervaloId = null;
let ultimaMudanca = 0;

const rotulos = {
    foco: 'Foco',
    'descanso-curto': 'Descanso curto',
    'descanso-longo': 'Descanso longo'
};

musicaFocoInput.addEventListener('change', async () => {
    const mudanca = ++ultimaMudanca;

    if (musicaFocoInput.checked) {
        try {
            await musica.play();
        } catch (erro) {
            if (mudanca !== ultimaMudanca) return;
            console.error('Não foi possível reproduzir o áudio:', erro);
            musicaFocoInput.checked = false;
        }
    } else {
        musica.pause();
    }
});

focoBt.addEventListener('click', () => {
    alterarContexto('foco');
    focoBt.classList.add('active');
});

curtoBt.addEventListener('click', () => {
    alterarContexto('descanso-curto');
    curtoBt.classList.add('active');
});

longoBt.addEventListener('click', () => {
    alterarContexto('descanso-longo');
    longoBt.classList.add('active');
});

function alterarContexto(contexto) {
    let mensagem;

    switch (contexto) {
        case 'foco':
            mensagem = `Otimize sua produtividade,<br>
                <strong class="app__title-strong">mergulhe no que importa.</strong>`;
            break;
        case 'descanso-curto':
            mensagem = `Que tal dar uma respirada?<br>
                <strong class="app__title-strong">Faça uma pausa curta!</strong>`;
            break;
        case 'descanso-longo':
            mensagem = `Hora de voltar à superfície.<br>
                <strong class="app__title-strong">Faça uma pausa longa.</strong>`;
            break;
        default:
            return;
    }

    botoes.forEach((botao) => {
        botao.classList.remove('active');
    });

    html.setAttribute('data-contexto', contexto);
    banner.setAttribute('src', `./imagens/${contexto}.png`);
    titulo.innerHTML = mensagem;
    modoAtual.textContent = `Modo selecionado: ${rotulos[contexto]}`;
}

const contagemRegressiva = () => {
    if (tempoDecorridoEmSegundos <= 0) {
        zerar();
        return;
    }

    tempoDecorridoEmSegundos -= 1;
    console.log('Temporizador: ' + tempoDecorridoEmSegundos);

    if (tempoDecorridoEmSegundos === 0) {
        zerar();
        void somFinalizar.play().catch(console.error);
        alert('Tempo finalizado!');
    }
};

function iniciarOuPausar() {
    if (intervaloId !== null) {
        zerar();
        void somPausar.play().catch(console.error);
        return;
    }

    if (tempoDecorridoEmSegundos <= 0) {
        return;
    }

    intervaloId = setInterval(contagemRegressiva, 1000);
    void somIniciar.play().catch(console.error);
}

function zerar() {
    clearInterval(intervaloId);
    intervaloId = null;
}

startPauseBt.addEventListener('click', iniciarOuPausar);
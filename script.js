const html = document.querySelector('html');
const focoBt = document.querySelector('.app__card-button--foco');
const curtoBt = document.querySelector('.app__card-button--curto');
const longoBt = document.querySelector('.app__card-button--longo');
const banner = document.querySelector('.app__image');
const titulo = document.querySelector('.app__title');
const modoAtual = document.querySelector('#modo-atual');
const botoes = document.querySelectorAll('.app__card-button');
const musicaFocoInput = document.querySelector('#alternar-musica');

const musica = new Audio('./sons/luna-rise-part-one.mp3');
musica.loop = true;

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
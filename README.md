# Pedra, Papel e Tesoura ✊✋✌️

Jogo clássico de **Pedra, Papel e Tesoura** jogado direto no navegador. Você escolhe sua jogada, o "inimigo" escolhe a dele aleatoriamente e o resultado sai na hora — sem recarregar a página.

## Como jogar

1. Abra o `index.html` no navegador.
2. Clique em uma das três opções do lado **Player** (pedra, papel ou tesoura).
3. O lado **Inimigo** revela a jogada dele e o resultado aparece no topo.
4. Continue clicando para jogar novas rodadas. O **placar** embaixo acompanha vitórias, empates e derrotas.

## Regras

- Pedra vence tesoura.
- Tesoura vence papel.
- Papel vence pedra.
- Jogadas iguais dão empate.

## Tecnologias

- HTML5
- CSS3 (Flexbox)
- JavaScript puro (Vanilla JS), sem dependências

## Estrutura

```
.
├── img/
│   ├── paper.png      # imagem de papel
│   ├── rock.png       # imagem de pedra
│   └── scisor.png     # imagem de tesoura
├── index.html         # marcação da página
├── script.js          # lógica do jogo
└── style.css          # estilos
```

## Como rodar

Não precisa de build nem instalação. Basta abrir o `index.html` no navegador.

Para servir localmente (opcional):

```bash
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Detalhes de implementação

- Cada lado (Player/Inimigo) tem um título próprio, colocado **fora** do container de opções. Assim o JavaScript lê somente as imagens de jogada (`img[data-opt]`) e nunca confunde o título com uma opção.
- Os caminhos das imagens são **relativos**, então o projeto funciona tanto abrindo o arquivo localmente quanto publicado em uma subpasta (ex.: GitHub Pages).
- A opção escolhida por cada lado fica destacada (opacidade cheia); as demais continuam apagadas.

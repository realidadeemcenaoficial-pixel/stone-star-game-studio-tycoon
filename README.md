<div align="center">

# ⭐ Stone Star: Game Studio Tycoon
### Da Garagem ao Jogo do Ano

**Comece pequeno. Monte seu estúdio. Crie jogos. Conquiste a indústria.**

Um tycoon independente em **2D Pixel Art + exploração 3D**, feito para navegador e dispositivos móveis. Transforme uma pequena equipe em um estúdio capaz de lançar o próximo grande sucesso.

[🎮 JOGAR NO NAVEGADOR](https://realidadeemcenaoficial-pixel.github.io/stone-star-game-studio-tycoon/) · [⭐ DAR STAR](https://github.com/realidadeemcenaoficial-pixel/stone-star-game-studio-tycoon) · [🐛 REPORTAR PROBLEMA](https://github.com/realidadeemcenaoficial-pixel/stone-star-game-studio-tycoon/issues)

<sub>O link de jogo ficará disponível após ativar o GitHub Pages e concluir a primeira publicação.</sub>

</div>

---

## 🎮 Conheça o jogo

Você começa com uma estrutura simples e um grande objetivo: construir um estúdio de desenvolvimento de games reconhecido pelo mercado. Contrate profissionais, organize o escritório, pesquise melhorias, desenvolva projetos e acompanhe sua empresa crescer.

### Prévia do gameplay

> Os espaços abaixo estão preparados para receber capturas reais do jogo. Não usamos imagens fictícias como se fossem gameplay.

| Escritório 2D | Cidade e exploração 3D |
|:---:|:---:|
| ![Captura do escritório 2D](assets/screenshots/office-2d.png) | ![Captura da cidade 3D](assets/screenshots/city-3d.png) |
| *Adicionar captura real do escritório* | *Adicionar captura real da cidade* |

**GIF de apresentação:** coloque um arquivo em `assets/screenshots/gameplay.gif` e substitua este bloco por `![Gameplay Stone Star](assets/screenshots/gameplay.gif)`.

## ✨ O que você pode fazer

- 🏢 **Construir seu estúdio:** evolua o escritório, expanda a estrutura e gerencie seus recursos.
- 👥 **Montar uma equipe:** trabalhe com Bia, Leo e outros profissionais do estúdio.
- 🎨 **Desenvolver jogos:** escolha projetos, avance no desenvolvimento e prepare lançamentos.
- 🧪 **Pesquisar melhorias:** use o laboratório e evolua os atributos dos seus projetos.
- 🌆 **Explorar em 3D:** saia do gerenciamento e caminhe pela cidade com controles próprios para dispositivos móveis.
- 🏆 **Buscar o Jogo do Ano:** aumente sua reputação e dispute espaço com estúdios rivais.
- 💾 **Salvar sua carreira:** utilize os espaços de save disponíveis no jogo.

## 🧭 Como jogar agora

1. Abra o endereço de jogo acima quando o GitHub Pages estiver publicado.
2. Aguarde o carregamento dos recursos. A primeira abertura pode exigir conexão com a internet.
3. Escolha um espaço de save e inicie sua carreira.
4. Contrate equipe, desenvolva projetos e administre o crescimento da StoneStar.

### Executar localmente

O projeto é uma aplicação web estática. Não precisa de compilação para abrir a versão básica:

1. Baixe o repositório em **Code → Download ZIP** ou clone-o:
   ```bash
   git clone https://github.com/realidadeemcenaoficial-pixel/stone-star-game-studio-tycoon.git
   cd stone-star-game-studio-tycoon
   ```
2. Inicie um servidor HTTP local na pasta do projeto:
   ```bash
   python -m http.server 8000
   ```
3. Acesse `http://localhost:8000` no navegador.

> Recomendamos um servidor HTTP em vez de abrir o HTML como arquivo local: módulos, Workers e recursos WebAssembly podem ser bloqueados por políticas do navegador em `file://`. A versão 3D utiliza Three.js e pode precisar de conexão para carregar dependências externas.

## 🧰 Tecnologias

| Tecnologia | Utilização |
|---|---|
| HTML5, CSS3 e JavaScript | Interface, lógica e sistemas do jogo |
| Canvas 2D / Pixel Art | Escritório e apresentação do gerenciamento |
| Three.js + WebGL | Ambientes e exploração 3D |
| Web Workers | Processamento fora da thread visual, quando disponível |
| Rust + WebAssembly | Núcleo de simulação integrado ao pipeline V2 |
| Capacitor 7 | Empacotamento Android |
| GitHub Actions | Validação e compilação automatizada |

**Compatibilidade:** navegadores modernos para desktop e Android. Recursos gráficos avançados dependem do navegador e do hardware; o desempenho não é garantido em todos os aparelhos.

## 📌 Estado do projeto

<sub>Projeto independente em desenvolvimento ativo. A documentação descreve o estado do código, não uma certificação de desempenho.</sub>

- [x] Jogo web 2D com gerenciamento de estúdio
- [x] Modo de exploração 3D com Three.js
- [x] Interface adaptada para telas móveis
- [x] Estrutura de empacotamento Android com Capacitor
- [x] Primeira integração de Rust/WASM e Worker na branch de evolução V2
- [ ] Publicação do GitHub Pages
- [ ] Validação automatizada completa da V2
- [ ] Testes de desempenho em aparelhos Android físicos
- [ ] Migração de renderização para WebGPU (em avaliação; WebGL continua como renderizador atual)

A integração WebGPU ainda não substitui o renderizador Three.js/WebGL. A telemetria de memória e bateria depende das APIs expostas pelo navegador. Consulte o histórico de alterações e os Pull Requests para acompanhar o desenvolvimento.

## 🗂️ Estrutura do projeto

```text
.
├── index.html                 # Entrada principal do jogo
├── assets/
│   ├── platform.js            # Detecção de capacidades e qualidade
│   ├── office3d.js            # Cena 3D do escritório
│   ├── expansion.js           # Sistemas de expansão e gerenciamento
│   ├── hybrid.js              # Ponte Worker/WASM e telemetria
│   ├── simulation.worker.js   # Worker de simulação
│   ├── icon.svg               # Ícone do projeto
│   └── screenshots/           # Capturas reais do gameplay
├── rust-engine/               # Núcleo de simulação em Rust
├── .github/workflows/         # Automação CI/CD e GitHub Pages
├── CONTRIBUTING.md
├── CHANGELOG.md
└── LICENSE
```

## 🤝 Como contribuir

Ideias, sugestões, relatos de bugs e melhorias são bem-vindos. Antes de abrir uma contribuição, leia [CONTRIBUTING.md](CONTRIBUTING.md). Para problemas, utilize [GitHub Issues](https://github.com/realidadeemcenaoficial-pixel/stone-star-game-studio-tycoon/issues).

## ⭐ Apoie o projeto

Se você gostou da proposta, **marque este repositório com uma estrela**. O Star ajuda outras pessoas a descobrir o Stone Star e mostra que existe interesse no desenvolvimento.

1. Abra o repositório.
2. Toque em **Star** no canto superior direito.
3. Compartilhe o projeto com quem gosta de tycoon, simulação e criação de jogos.

**Uma estrela faz a StoneStar chegar a mais jogadores!**

---

## English

**Stone Star: Game Studio Tycoon** is an independent 2D/3D studio-management game. Build your team, develop games, expand your office, explore a 3D city, and aim for Game of the Year.

- [Play in browser](https://realidadeemcenaoficial-pixel.github.io/stone-star-game-studio-tycoon/) — available after GitHub Pages is enabled and deployed.
- [Star the repository](https://github.com/realidadeemcenaoficial-pixel/stone-star-game-studio-tycoon)
- [Report an issue](https://github.com/realidadeemcenaoficial-pixel/stone-star-game-studio-tycoon/issues)

The project is under active development. See the Portuguese documentation above for current features, setup instructions, and known limitations.

---

<div align="center">
<sub>Stone Star: Game Studio Tycoon · Projeto independente · Licença MIT</sub>
</div>

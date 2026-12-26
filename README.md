# Stone Star: Game Studio Tycoon — Da Garagem ao Jogo do Ano

Stone Star é um jogo independente de simulação e gerenciamento de um estúdio de desenvolvimento de games. Comece com recursos limitados, monte sua equipe, desenvolva jogos, pesquise melhorias e expanda sua empresa.

## Como jogar

1. Abra `index.html` em um navegador moderno.
2. Crie seu perfil e escolha a dificuldade.
3. Comece sua carreira, contrate funcionários e equipe o escritório.
4. Desenvolva jogos, pesquise melhorias e lance seus projetos.
5. Explore o modo de passeio 3D e avance até conquistar o Jogo do Ano.

## Tecnologias

- HTML5, CSS3 e JavaScript
- Canvas 2D para elementos de interface e gerenciamento
- Three.js para o passeio 3D
- localStorage para salvamento local

O modo 3D da versão web carrega Three.js por CDN e precisa de conexão com a internet.

## Publicar com GitHub Pages

1. Abra **Settings → Pages**.
2. Em **Build and deployment**, escolha **Deploy from a branch**.
3. Selecione a branch `main` e a pasta `/ (root)`.
4. Salve e aguarde a publicação.

## Gerar APK Android de teste

1. Abra **Actions**.
2. Selecione **Gerar APK Android**.
3. Toque em **Run workflow**.
4. Quando terminar, baixe o artefato `stone-star-apk` e extraia o arquivo `app-debug.apk`.

O workflow gera uma compilação **debug** para testes, não um APK de release assinado para publicação em lojas.

## Código aberto

Projeto disponibilizado sob a licença MIT. Consulte [LICENSE](LICENSE). Sugestões e contribuições são bem-vindas por Issues e Pull Requests.

## Estado do projeto

Projeto independente em desenvolvimento. Compatibilidade e desempenho podem variar conforme o navegador e o dispositivo.

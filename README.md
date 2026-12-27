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

## Gerar APK Android V2

1. Abra **Actions**.
2. Selecione **StoneStar Game Studio Tycoon V2 - APK Release**.
3. Toque em **Run workflow**.
4. Quando terminar, baixe o artefato `StoneStar-Game-Studio-Tycoon-V2` e extraia o arquivo `app-debug.apk`.

O workflow gera um APK Android na variante **Release**, com `versionName 2.0`, `versionCode 2` e o mesmo `applicationId` da versão anterior. A assinatura de instalação usa a chave debug automática do ambiente de compilação; para atualizações contínuas no mesmo aparelho e publicação em loja, configure uma chave de assinatura privada persistente.

## Código aberto

Projeto disponibilizado sob a licença MIT. Consulte [LICENSE](LICENSE). Sugestões e contribuições são bem-vindas por Issues e Pull Requests.

## Estado do projeto

Projeto independente em desenvolvimento. Compatibilidade e desempenho podem variar conforme o navegador e o dispositivo.


## Versão V2

A V2 adiciona o modo Cidade em tela imersiva, joystick analógico virtual, câmera orbital por toque, gerenciamento de andares e módulos de expansão empresarial. A renderização Three.js permanece em WebView/Capacitor e foi configurada para reduzir o custo gráfico em dispositivos móveis.


## Arquitetura híbrida V2

A V2 utiliza uma arquitetura web híbrida baseada em capacidades reais do navegador e do dispositivo:

- HTML5/CSS3/JavaScript como plataforma principal.
- Three.js sobre WebGL para a cena 3D, com fallback de compatibilidade.
- Camada `assets/platform.js` para detectar WebGL/WebGL2, disponibilidade de WebGPU, Web Workers, WebAssembly, IndexedDB, memória aproximada e núcleos lógicos.
- Perfis de qualidade adaptativos (economia, equilibrado e alto), usados pelo renderizador 3D.
- Capacitor 7 para empacotamento Android.

WebGPU, WebAssembly, Workers e APIs de armazenamento são capacidades detectadas para permitir integrações futuras; não são declaradas como sistemas de jogo já implementados quando ainda não há módulo consumidor. Rust, C/C++ e Java/Kotlin só serão adicionados quando houver uma função concreta: Rust/C/C++ via WebAssembly para processamento medido como gargalo, e Java/Kotlin para integrações nativas Android específicas. Isso evita peso, dependências e manutenção sem benefício comprovado.

A qualidade adaptativa limita DPR e taxa de quadros conforme recursos detectados. O perfil é uma estimativa inicial; o ajuste fino depende de testes em aparelhos reais.

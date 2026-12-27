# Contribuindo com Stone Star

Obrigado pelo interesse em contribuir com **Stone Star: Game Studio Tycoon**.

## Antes de começar

1. Confira as [Issues abertas](https://github.com/realidadeemcenaoficial-pixel/stone-star-game-studio-tycoon/issues) para evitar trabalho duplicado.
2. Para mudanças grandes, abra uma Issue descrevendo a proposta antes de implementar.
3. Faça alterações pequenas e focadas. Preserve os sistemas existentes e os saves dos jogadores.

## Preparar o ambiente

- Node.js 20 ou superior (para ferramentas opcionais).
- Navegador moderno com suporte a HTML5, JavaScript e WebGL.
- Python 3 ou outro servidor HTTP estático para executar localmente.

Na raiz do projeto:

```bash
python -m http.server 8000
```

Abra `http://localhost:8000`.

## Padrões de contribuição

- Mantenha a interface e os textos do jogo em português brasileiro.
- Preserve compatibilidade com telas pequenas e dispositivos Android de entrada.
- Evite dependências novas sem benefício técnico claro.
- Não remova funcionalidades, dados salvos ou compatibilidade sem discutir a mudança.
- Comente trechos complexos e prefira nomes claros.
- Nunca envie senhas, tokens, chaves privadas ou dados pessoais.

## Pull Request

Inclua no PR:

- O que foi alterado e por quê.
- Como testar a mudança.
- Capturas de tela ou vídeo, quando houver alteração visual.
- Limitações conhecidas e impacto em desempenho, memória ou saves.

Antes de enviar, teste o jogo em navegador e confira o console por erros. Alterações em Rust/WASM também devem passar por `cargo test`.

## Relato de bugs

Informe o navegador, dispositivo, passos para reproduzir, resultado esperado e resultado observado. Não inclua informações privadas.

Ao contribuir, você concorda que sua contribuição será disponibilizada sob a licença MIT do projeto.

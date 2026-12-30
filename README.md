# Cakto Grand Prix: o jogo

Corrida infinita da Cakto no navegador, para celular e computador, feita para quem espera o atendimento no chat.

- **Percurso:** 12 cidades (13 nas edições de praia), com ponte, túnel e bifurcação. O cenário segue o calendário (Natal, Ano Novo, Carnaval, Festa Junina e outros).
- **Modos:** corrida livre e desafio do dia, com a mesma pista para todos na data.
- **Garagem:** 5 carros e 8 cores. Três carros são liberados jogando.
- **Ajuste automático:** gráficos conforme tela, placa de vídeo, memória e internet.
- **Sem banco:** ao fechar a página, a corrida e o placar zeram.

## Arquivos

| Arquivo | Para quê |
|---|---|
| `index.html`, `jogo.js`, `assets/` | O jogo |
| `cakto-jogo.js` | Abre o jogo por cima da página e avisa quando chega mensagem no chat |
| `demo.html` | Demonstração com um chat simulado |

## Instalar na página

Inclua depois do Gleap e use o link `gleap://action/jogar` na mensagem do chat:

```html
<script src="https://ENDERECO-DO-JOGO/cakto-jogo.js"></script>
```

## Testar no computador

```bash
python3 -m http.server 8791
```

Abra `http://127.0.0.1:8791/demo.html`. Para ver outra data, use `/?tema=natal`.

## Antes de usar com clientes

O placar ao vivo usa um serviço público de testes (MQTT). Troque por um serviço próprio em `jogo.js`, na constante `URLS`.

Créditos do modelo 3D em `CREDITOS.txt`.

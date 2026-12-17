# ARA 1145 · Companheiro de Saúde Bucal

[English](README.md) · **Português** · [Español](README.es.md)

![ARA 1145 demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1145 logo" width="96" align="left">

**Dois minutos, quatro quadrantes, todo dia — um sorriso menta-azul que mantém sua rotina honesta.**

O ARA 1145 acompanha rotinas de cuidado bucal: registros diários (escovações, fio dental, enxaguante, segundos por quadrante, flags opcionais de dor/inchaço) viram pontuação 0–100 por dia, sequência, consistência do fio, equilíbrio dos quadrantes e próximos passos gentis. Tudo na sua máquina: sem conta, sem telemetria, zero dependências (só biblioteca padrão do Node 22+).

<br clear="left">

![Print da interface](assets/print.png)

## O que faz

- **Pontuação diária (0–100)** — escovar 2× (55), fio dental (25), enxaguante (10) e equilíbrio dos quadrantes (10).
- **Sequência e consistência** — dias seguidos ≥70, contagens de fio/enxaguante, melhor e pior dia.
- **Equilíbrio dos quadrantes** — segundos totais por quadrante e o mais fraco para vigiar.
- **Timer de dois minutos** — a arcada do sorriso acende quadrante a quadrante (4 × 30 s).
- **Honestidade com sinais de alerta** — dor ou inchaço em qualquer registro gera recomendação clara de procurar um dentista.
- **Página trilíngue** — interface completa EN (padrão) / PT / ES com seletor e preferência salva.

![Gráfico gerado pelo agente](assets/grafico.svg)

## Exemplo real (demo determinística)

```console
$ ./bin/ara1145 demo
ARA 1145 Oral Health Companion — demo (fictional week, 2026-12-17)
Days: 7 · Average score: 81.9/100 · Streak >=70: 4 days
Floss: 5/7 days · Mouthwash: 3/7 · Weakest quadrant: Q3
Recommendations: keep_flossing
```

Analise seus próprios dados de um arquivo JSON (veja `exemplo/rotina.json`):

```console
./bin/ara1145 analyze exemplo/rotina.json
```

## Como rodar

```console
./bin/ara1145 serve     # http://127.0.0.1:11450
./bin/ara1145 demo
./bin/ara1145 analyze exemplo/rotina.json
./bin/ara1145 grafico > assets/grafico.svg
make check
```

O inglês é o idioma padrão da interface; português e espanhol estão a um clique (seletor EN/PT/ES, preferência salva no navegador). A CLI aceita `--lang en|pt|es` onde imprime orientações.

## API

- `GET /` — interface web trilíngue (EN padrão, PT, ES)
- `GET /api/health` → `{"ok":true,"agente":"ara1145","porta":11450}`
- `GET /api/demo` — demo fictícia determinística em JSON
- `POST /api/analyze` — registros de rotina em JSON → pontuações, sequência, equilíbrio dos quadrantes, recomendações

## Testes

Rode `make check`: executa toda a suíte (núcleo, health/demo HTTP, paridade do dicionário trilíngue — mesmas chaves em EN/PT/ES — e os três READMEs linkados), regenera o gráfico e compara byte a byte, e roda a demo e o arquivo de exemplo. Sem rede.

## Privacidade

Local e privado por desenho: o servidor escuta só em `127.0.0.1`, sem conta, sem telemetria, sem CDN e sem chamada externa. Seus registros nunca saem desta máquina; nada é guardado a menos que você salve o JSON.

## Limites honestos

Isto é um companheiro de organização/educação, **não é aconselhamento médico nem diagnóstico**. Não examina você, não lê radiografias e não substitui um dentista. **Dor, inchaço, febre, trauma, dente quebrado ou sangramento que não para: procure um dentista prontamente** (urgência se o inchaço se espalhar ou houver dificuldade para respirar/engolir). Os limiares aqui são heurísticas simples de reflexão, não regras clínicas.

## Licença

MIT © 2026 allyxzs — see [LICENSE](LICENSE).

# ARA 1145 · Compañero de Salud Bucal

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![ARA 1145 demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1145 logo" width="96" align="left">

**Dos minutos, cuatro cuadrantes, cada día — una sonrisa menta-azul que mantiene honesta tu rutina.**

ARA 1145 sigue rutinas de cuidado bucal: registros diarios (cepillados, hilo, enjuague, segundos por cuadrante, banderas opcionales de dolor/hinchazón) se convierten en puntuación 0–100 por día, racha, constancia del hilo, equilibrio de cuadrantes y próximos pasos amables. Todo en tu máquina: sin cuenta, sin telemetría, cero dependencias (solo biblioteca estándar de Node 22+).

<br clear="left">

![Captura de la interfaz](assets/print.png)

## Qué hace

- **Puntuación diaria (0–100)** — cepillarse 2× (55), hilo (25), enjuague (10) y equilibrio de cuadrantes (10).
- **Racha y constancia** — días seguidos ≥70, conteos de hilo/enjuague, mejor y peor día.
- **Equilibrio de cuadrantes** — segundos totales por cuadrante y el más débil a vigilar.
- **Temporizador de dos minutos** — la arcada de la sonrisa se ilumina cuadrante a cuadrante (4 × 30 s).
- **Honestidad ante señales de alerta** — dolor o hinchazón en cualquier registro genera la recomendación clara de acudir a un dentista.
- **Página trilingüe** — interfaz completa EN (predeterminado) / PT / ES con selector y preferencia guardada.

![Gráfico generado por el agente](assets/grafico.svg)

## Ejemplo real (demo determinista)

```console
$ ./bin/ara1145 demo
ARA 1145 Oral Health Companion — demo (fictional week, 2026-12-17)
Days: 7 · Average score: 81.9/100 · Streak >=70: 4 days
Floss: 5/7 days · Mouthwash: 3/7 · Weakest quadrant: Q3
Recommendations: keep_flossing
```

Analiza tus propios datos desde un archivo JSON (ver `exemplo/rotina.json`):

```console
./bin/ara1145 analyze exemplo/rotina.json
```

## Cómo ejecutarlo

```console
./bin/ara1145 serve     # http://127.0.0.1:11450
./bin/ara1145 demo
./bin/ara1145 analyze exemplo/rotina.json
./bin/ara1145 grafico > assets/grafico.svg
make check
```

El inglés es el idioma predeterminado de la interfaz; portugués y español están a un clic (selector EN/PT/ES, preferencia guardada en el navegador). La CLI acepta `--lang en|pt|es` donde imprime orientaciones.

## API

- `GET /` — interfaz web trilingüe (EN predeterminado, PT, ES)
- `GET /api/health` → `{"ok":true,"agente":"ara1145","porta":11450}`
- `GET /api/demo` — demo ficticia determinista en JSON
- `POST /api/analyze` — registros de rutina en JSON → puntuaciones, racha, equilibrio de cuadrantes, recomendaciones

## Pruebas

Ejecuta `make check`: corre toda la suite (núcleo, health/demo HTTP, paridad del diccionario trilingüe — mismas claves en EN/PT/ES — y los tres README enlazados), regenera el gráfico y lo compara byte a byte, y ejecuta la demo y el archivo de ejemplo. Sin red.

## Privacidad

Local y privado por diseño: el servidor escucha solo en `127.0.0.1`, sin cuenta, sin telemetría, sin CDN y sin llamadas externas. Tus registros nunca salen de esta máquina; nada se guarda salvo que guardes el JSON tú mismo.

## Límites honestos

Esto es un compañero de organización/educación, **no es consejo médico ni un diagnóstico**. No puede examinarte, leer radiografías ni reemplazar a un dentista. **Dolor, hinchazón, fiebre, trauma, un diente roto o sangrado que no se detiene: acude pronto a un dentista** (urgencias si la hinchazón se extiende o cuesta respirar/tragar). Los umbrales aquí son heurísticas simples de reflexión, no reglas clínicas.

## Licencia

MIT © 2026 allyxzs — see [LICENSE](LICENSE).

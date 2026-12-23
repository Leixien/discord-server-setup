# Server Discord su misura

Preparo e curo server Discord: canali, ruoli, permessi, un bot di moderazione e gli avvisi di Twitch.

**[Componi il tuo server](https://leixien.github.io/discord-server-setup/?lang=it)** · [Read in English](README.md)

## Cosa faccio

- **Struttura.** Canali raggruppati per argomento, con testo e vocali insieme, e zone private che gli ospiti non vedono.
- **Ruoli e permessi.** Ogni grado può fare il suo lavoro e niente di più.
- **Moderazione.** Warn, timeout, anti-flood e un registro, con [Halcon](https://leixien.github.io/halcon-bot-landingpage/), il bot che ho scritto io.
- **Stanze vocali su richiesta.** Si entra in un canale, nasce una stanza, e quando è vuota sparisce.
- **Avvisi di Twitch.** Un messaggio per diretta, che si chiude quando la diretta finisce. L'avviso arriva solo a chi lo vuole.
- **Server già esistenti.** Prima mando l'elenco delle modifiche, poi lavoro dopo il tuo sì.

Per chiedere un server, componilo sul sito e mandami il testo su Discord (`leixien`), oppure [apri una richiesta qui](https://github.com/Leixien/discord-server-setup/issues/new?template=server-request.yml). Le richieste su GitHub sono pubbliche.

## Cosa c'è qui dentro

| Cartella | Contenuto |
| --- | --- |
| [`blueprints/`](blueprints) | Strutture di server pronte, in JSON: clan di gioco, community di uno streamer, gruppo di amici |
| [`docs/`](docs) | Come lavoro: lista di controllo, permessi, avvisi di Twitch, consegna, modello di preventivo |
| [`site/`](site) | La landing, in React. Le anteprime nascono dai modelli |

Il codice del bot non è qui.

## Lavorare sul sito

Serve Node 22 o più recente.

```bash
cd site
npm install
npm run dev     # anteprima locale
npm test        # controlla i modelli e il testo della richiesta
npm run build
```

A ogni push su `main` partono i test e il sito viene pubblicato su GitHub Pages.

Non affiliato a Discord o Twitch.

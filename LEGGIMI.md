# Monstra: quale file cambiare

Ogni parte del sito ha il suo file. Per sostituirne una, carica su GitHub il nuovo file **con lo stesso nome**.

| Voglio cambiare | File |
|---|---|
| Prodotti, prezzi, foto | `prodotti.js` (si scarica dalla pagina Gestione) |
| Soldati già pronti | `build.js` e le immagini `img/sold-*.webp` |
| Immagine dietro a un soldato | campo `sfondo` in `build.js` (immagine antica nella cartella `img`) |
| Colori e aspetto generale | `stile.css` |
| Negozio, scheda prodotto, pagina build | `negozio.js` |
| Armeria | `armeria.js`, `armeria.css` |
| Avatar e pezzi in 3D | immagini `img/av-*.webp`, `img/om-*.webp`, `img/pezzi.webp`; `avatar.js`, `avatar-dati.js` |
| Laboratorio degli stemmi | `stemma.js`, `stemma.css` |
| Figure araldiche | `figure.js` |
| Icona | `img/icona-192.png`, `img/icona-512.png` |
| Mappa e nuvole | `mappa.js`, `mappa.css`, `img/mappa-*.jpg` |
| Arazzo in prima pagina, fondo di lino, piedistallo | `img/arazzo.jpg`, `img/lino.jpg`, `img/piedistallo.webp` |
| Finestre dei periodi storici | `img/epoca-*.webp` (disegni originali di Monstra) |
| Soldati nelle nicchie | `img/sold-*.webp` |
| Ricerca (studi sulle fonti) | `ricerca.js`, `ricerca.css` |
| Confini delle nazioni | `mappa-dati.js` |
| Carrello e salvati | `carrello.js` |
| Pagina per caricare prodotti | `gestione.js` |
| Memoria e passaggio tra le pagine (delicato) | `base.js` |
| Elenco dei file (delicato) | `index.html` |

## Regole per chi modifica il codice

- Ogni sezione si registra con `M.sezione('nome', (elemento, argomento) => {...})` e si apre con `#nome`.
- Le sezioni usano solo le funzioni di `base.js` (`M.catalogo`, `M.prod`, `M.metti`, `M.carta`, `M.foto`, `M.salva`, `M.vai`) e `M.disegno`, `M.avatar`, `M.FORME` di `avatar.js`.
- Un prodotto ha: id, nome, slot, forma, prezzo, da, a, materiale, spessore, peso, misure, produzione, uso, descrizione, fonti, voto, foto (elenco di immagini caricate o link https), originale, licenza, fonteFoto, bottega, punti, disp, consegna, taglie, area (elenco di zone, vedi `M.AREE`).
- I dati del visitatore stanno in localStorage, chiave `monstra1`. Non cambiare la chiave né gli id dei prodotti.
- I testi dei prodotti passano sempre da `M.esc` prima di entrare nella pagina.
- Filtro storico: `M.st.filtro` ({nome, anno, area}) e `M.giusto(prodotto)`. La spunta è `M.spunta()`.
- Uno stemma è un oggetto (vedi `M.VUOTO` in `stemma.js`); gli stemmi salvati stanno in `M.st.stemmi`.

## Licenze e crediti

- Foto dei pezzi storici: The Metropolitan Museum of Art, solo oggetti segnati Public Domain, caricate dal sito del museo. Verificati uno per uno.
- Figure dell'Arazzo di Bayeux: Historic Tale Construction Kit (htck/bayeux), licenza MIT, Copyright (c) 2015 Mathieu Thoretton.
- Confini d'Europa: adattati da Cliopatria, Seshat Global History Databank, CC BY 4.0 (credito obbligatorio, visibile sulla mappa). Nel 476 il regno di Odoacre è aggiunto a mano. Terrasanta: ricostruzione Monstra.
- Rilievi, coste e fiumi: Natural Earth, pubblico dominio.
- Corpo, pelle e capelli dell'avatar: MakeHuman, CC0. Luce delle immagini: Poly Haven, CC0 (pacchetto pmndrs). Armature modellate per Monstra.
- Carattere del titolo: Grenze Gotisch, licenza OFL (`img/grenze.woff2`).
- Figure araldiche: Armoria, solo quelle CC0, più sette disegnate per Monstra.
- Icona e sfondo del cavaliere dell'Impero: Codice Manesse, f. 237r, pubblico dominio.

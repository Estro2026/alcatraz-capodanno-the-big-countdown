# Handoff sviluppo — The Big Countdown · Capodanno Alcatraz Milano (31/12/2026)

Landing statica bilingue (IT/EN). Nessun backend, nessun database, nessun cookie, nessun tracker, nessuna dipendenza runtime.
Sorgente di riferimento grafico: https://alcatrazmilano.it/the-big-count-down/ (APPROVATO: `styles.css` è identico al CSS di quella pagina e non va modificato).

## 1. Contenuto dello zip
| Percorso | Cosa è |
|---|---|
| `index.html`, `en.html` | Pagina IT / EN. **Generate**: non modificare a mano |
| `privacy.html`, `privacy-en.html` | Privacy policy IT / EN. Generate |
| `scripts/build-pages.js` | **Unica sorgente dei testi IT+EN** e della struttura. `node scripts/build-pages.js` rigenera le 4 pagine |
| `styles.css` | CSS originale della pagina live (non toccare) |
| `capodanno.css` | Solo le aggiunte: orari, console countdown, cenone/carosello, footer, responsive, privacy |
| `app.js` | Countdown, tappe musicali, finestre CTA, carosello, effetti, coriandoli |
| `config.js` | `ticketUrl` = link DICE tracciato delle adv |
| `favicon.ico` | Favicon ufficiale alcatrazmilano.it |
| `assets/` | Solo gli asset usati (immagini, font NixieFilament/Panel/NeonWire/AtomicPanel, foto cenone ottimizzate) |
| `scripts/build.py`, `.github/workflows/pages.yml` | Pacchetto statico `dist/` e pubblicazione GitHub Pages manuale (opzionali) |
| `docs/screenshots/` | Riferimento visivo IT/EN, desktop 1440, tablet 768, mobile 390 |

Esclusi dallo zip perché non usati: `assets/videoo header.mp4`, font GT America (`assets/fonts/`), foto `219e568456.jpg` (tolta dal design). Restano nella repository GitHub.

## 2. Avvio e modifica
```sh
node scripts/build-pages.js          # rigenera le 4 pagine dai testi
node -e "require('http').createServer((q,r)=>require('fs').createReadStream('.'+(q.url==='/'?'/index.html':q.url.split('?')[0]).replace(/%20/g,' ')).on('error',()=>{r.statusCode=404;r.end()}).pipe(r)).listen(8765)"
```
Aprire http://127.0.0.1:8765/ (IT) e /en.html. Pubblicazione: caricare il contenuto della cartella (tutti i file elencati sopra, `assets/` incluso) in una cartella statica; percorsi tutti relativi, funziona anche in sottocartella.
Dopo modifiche a CSS/JS incrementare i parametri `?v=` in `scripts/build-pages.js` (cache busting) e rigenerare.

## 3. Link e integrazioni (tutti verificati HTTP 200)
- **Biglietti / tavoli / cena**: `https://link.dice.fm/web31dicembre` (link DICE per prenotazioni; DICE mostra le opzioni al click su «Compra»). Definito in `config.js` e riportato nei pulsanti (`data-action="biglietti"` e `data-action="tavoli"` aprono in nuova scheda, `noopener`).
- **Tavoli**: mail `discoteca@alcatrazmilano.it`, tel. 380 753 2229, WhatsApp `https://api.whatsapp.com/send/?phone=393807532229&text&type=phone_number&app_absent=0` (stesso link nel footer e nelle finestre CTA).
- **Segreteria**: `info@alcatrazmilano.it`, 02 690 163 52.
- Esterni nel footer/privacy: alcatrazmilano.it, /cookie-policy/, /regolamento/, /privacy-policy/, garanteprivacy.it.
- Ancore interne: `#countdown`, `#cenone`, `#orari`, `#format`, `#partecipa` (tutte presenti, nessun id duplicato).

## 4. Comportamenti da conservare
- **Header** sticky con voci «Countdown e musica» / «Il cenone», switch IT/EN, pulsante Biglietti; si compatta oltre 90 px di scroll.
- **Orari serata**: 19:30 Cena → `#cenone`; 21:30 Discoteca → `#countdown`. Nessun effetto glow.
- **Countdown**: 6 tappe (Milano, Tokyo, Mexico City, New York, Rio, One World). Il countdown usa la mezzanotte reale della città (UTC offset fissi in `app.js`: +1, +9, −6, −5, −3); One World usa Milano. Le ore delle tappe musicali sono italiane. A 0 su Milano parte il confetti (anteprima con `#festa`).
- **Finestra CTA** (`<dialog>`): solo «Richiedi informazioni» (mail, telefono, WhatsApp). «Prenota un tavolo» porta direttamente a DICE.
- **Menu cenone**: carosello scroll-snap nativo + frecce + trascinamento mouse; senza JS resta scorrevole.
- **Cookie**: nessun banner (la pagina non installa cookie di profilazione/marketing). Se si aggiungono pixel adv/analytics serve CMP/consenso e aggiornamento della privacy.
- `prefers-reduced-motion`: disattiva reveal, animazioni cifre, confetti.
- **Font** (regole della live): NixieFilament neon maiuscolo per titoli/orari/città; Panel per pulsanti e h3; Arial per testi; monospace per etichette. La NixieFilament non ha la «È»: l'accento è disegnato in CSS (`.gr`).

## 5. Responsive
Verificato con Chrome a 320, 375, 390, 768, 1024, 1440 px (IT+EN): nessun overflow orizzontale, target touch ≥ 40–44 px, testi ≥ 10 px su mobile. Breakpoint principali: 1000, 960, 860, 700, 600, 520, 380 px. Non testati: dispositivi fisici, Safari/iOS, Firefox.

## 6. Da completare prima del go-live (non risolvibile lato codice)
1. **Dati societari obbligatori (art. 2250 c.c.)** nel footer, blocco «Società» (commento in `scripts/build-pages.js`): REA/Registro Imprese, capitale sociale, codice fiscale, sede legale se diversa, eventuale socio unico/liquidazione. Oggi: Alcatraz Srls, Via Valtellina 25, 20159 Milano, P.IVA 12346600153. Nota: il sito ufficiale usa «Srls» (footer) e «Srl» (privacy iubenda): confermare la ragione sociale.
2. **Privacy policy**: testo redatto su ciò che la pagina fa; da far validare al titolare/DPO. La versione EN è di cortesia. L'informativa iubenda ufficiale indica ancora `segreteria@`, qui è stato usato `info@`.
3. **Licenze**: font (GT America non più usati; NixieFilament/Panel/NeonWire/AtomicPanel provengono dal sito ufficiale) e **immagini cenone** (sembrano generate con AI: verificare diritti/dichiarazione).
4. Menu cenone ripreso dalla pagina evento ufficiale: confermare con il locale prima della pubblicazione.
5. Percorso di pubblicazione e hosting da confermare (nessun deploy effettuato).

## 7. Fonti dei contenuti
CLIENTE: link DICE, orari porte 19:30/21:30, mail tavoli, email segreteria, link WhatsApp. MATERIALE: sito e pagina evento alcatrazmilano.it, concept cenone. PROPOSTA: struttura della sezione cenone, console countdown+tappe, versione inglese, testi privacy.

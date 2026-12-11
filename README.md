# The Big Countdown + Cenone — Capodanno Alcatraz Milano 2026

Landing statica unica (HTML/CSS/JS, nessuna dipendenza, nessun backend, nessun cookie): countdown mondiale unificato, orari porte, cenone a buffet, info, footer societario e privacy policy.

## Struttura
- `index.html` / `en.html` — pagina unica IT / EN (**generate**: non modificare a mano)
- `privacy.html` / `privacy-en.html` — informativa privacy IT / EN (generate)
- `scripts/build-pages.js` — unica sorgente dei testi IT+EN: modifica lì e lancia `node scripts/build-pages.js`
- `config.js` — `ticketUrl` = link DICE tracciato delle adv (biglietti, tavoli e cena: DICE mostra le opzioni al click)
- `app.js` — countdown per città, tappe musicali, reveal, coriandoli a mezzanotte (anteprima: `#festa`)
- `styles.css` — CSS identico a quello della pagina live alcatrazmilano.it/the-big-count-down/ (non modificare)
- `capodanno.css` — solo aggiunte: orari porte, cenone, footer legale, privacy
- `assets/cenone/` — immagini concept del cenone, ottimizzate (originali in `Attachments/`, fuori repo)

## Anteprima
```sh
node -e "require('http').createServer((q,r)=>require('fs').createReadStream('.'+(q.url==='/'?'/index.html':q.url.split('?')[0]).replace(/%20/g,' ')).on('error',()=>{r.statusCode=404;r.end()}).pipe(r)).listen(8765)"
```
oppure `python3 -m http.server 8765`. Build statica: `python3 scripts/build.py` → `dist/`.

## Da completare prima del go-live
- **Dati societari (art. 2250 c.c.)**: nel footer ci sono solo Alcatraz Srls, sede operativa Via Valtellina 25 e P.IVA 12346600153 (fonte: sito ufficiale e privacy iubenda). Mancano REA/Registro Imprese, capitale sociale, codice fiscale, sede legale se diversa. Vedi commento in `index.html`. Nota: il sito usa «Srls» nel footer e «Srl» nella privacy iubenda.
- **Privacy**: testo redatto sulla base di ciò che la pagina fa (nessun tracker); da validare dal Titolare.
- **Cookie bar**: non necessaria finché non si aggiungono cookie di profilazione/tracking (pixel adv, analytics): in quel caso serve consenso.
- **Licenze** font GT America e diritti sulle immagini del cenone (sembrano generate con AI: verificare).
- Menu: ripreso dalla pagina evento ufficiale; orari: porte cena 19:30, discoteca 21:30 (il concept cenone indicava la pista alle 22:00, sostituito).

Materiali e font sono dell'evento, non open source.

# Prove dei contatti fra i pezzi del modello

Il perché e l'esito: [docs/VERIFICA_END_TO_END.md](../../docs/VERIFICA_END_TO_END.md). Niente di questa cartella è collegato al sito.

| File | A cosa serve |
|---|---|
| `segui_viaggio.js` | Segue «Il classico» sul sito com'è, dai dati al link aperto su un telefono emulato (serve Playwright) |
| `catena.js` | Prova della catena: giornata calcolata, fotografia, ingresso della navigazione, link |
| `sibillini.js` | Il giorno del Monte Vettore preso da `trip.yaml`, con i campi che mancano scritti a mano e segnalati |
| `viaggio_diverso.json` | Un viaggio inventato, lontano dai Sibillini |
| `prove.js` | Fa passare i due viaggi per la catena e li rompe apposta: `node prove.js` |

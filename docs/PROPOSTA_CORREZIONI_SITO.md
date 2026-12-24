# Correzioni al sito trovate dalla giornata: proposta (24/12/2026)

**Stato: proposta. Sul sito e nell'anteprima non è cambiato niente.** Si applica solo con l'ok di Claudio (D-55).

Le schermate, prima e dopo, sono in `/mnt/project-files/piattaforma/correzioni_sito/` (una per giornata, telefono Pixel 7 simulato).

| # | Giornata | Prima | Dopo |
|---|---|---|---|
| 1 | Giro in moto n. 1 | «…i tornanti di Forca di Gualdo: fino a Castelluccio sono 39 km, circa un'ora di guida.» | «…i tornanti di Forca di Gualdo: poi il Pian Grande e Castelluccio. Il giro intero, fino a casa, è di 108 km e circa 2 h 31 di guida.» |
| 2 | Rafting e Forca Canapine | Dalle 18:30 alla cena niente | 18:30 · Sauna e vasca calda |
| 3 | Fiastra, Sassotetto, Sarnano | Dalle 17:30 alla cena niente | 17:30 · Sauna e vasca calda |
| 4 | Castelluccio e Forca di Presta | Dopo Forca di Presta niente | 17:00 · Sauna e vasca calda |
| 5 | Giro in moto n. 4 | Dalle 17 alla cena niente | 17:00 · Sauna e vasca calda |
| 6 | Arrivo e Monte Abuzzago | «poi un pranzo veloce», senza dire dove | Pranzo · Tagliere da Brancaleone, a Norcia, con la sua scheda |

## Perché così

- **1.** I 39 km non tornano con il giro intero. Non ho potuto rimisurarli: Google Maps da qui non si apre. Il «dopo» usa solo numeri già verificati su Google il 19/12. Alternativa scartata: scrivere 54 o 56 km, ricavati per differenza e mai misurati.
- **2–5.** È lo stesso momento, con le stesse parole, che c'è già nel giro n. 1. Alternativa: lasciare il pomeriggio libero apposta. È una scelta di gusto, non un errore.
- **6.** Brancaleone è aperto tutti i giorni 8–19.30, a 19 minuti da casa, e nel sito c'è già. Alternativa scartata: Guaita, più vicino, ma lì si cena la sera stessa.

## Cosa non propongo

- **Mercoledì, Sienti'n può:** niente da correggere. Con la data messa il promemoria manda già da Brancaleone.
- **Mercoledì, Ristorante Tipico a Cascia:** manca davvero un'alternativa con scheda e telefono. Il testo dice «chiedete a FonteAntica un posto a Cascia». Per fare meglio serve un ristorante di Cascia verificato, che nella base dati non c'è.

## Prove fatte

Su una copia, non sul sito: `trip.yaml` corretto → blocchi generati → pagina. Cambiano solo i blocchi `PRG` e `EXTRA`; aperte su telefono simulato le sei giornate prima e dopo, più due che non cambiano; nessun errore JavaScript. **Non fatto:** il collaudo completo (`tools/collaudo.sh`), le prove su PC e la stampa. Si fanno dopo l'ok, prima di pubblicare.

Lo script che applica la proposta è `correzioni_sito/proposta.py` nei file condivisi.

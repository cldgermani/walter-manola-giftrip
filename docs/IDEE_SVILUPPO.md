# Idee di sviluppo nate sul sito dei Sibillini

Sono idee da valutare con Claudio, non lavoro deciso. Nessuna va implementata senza il suo sì.
Vengono dal lavoro sul sito di Walter e Manola. Servono soprattutto per il motore e il portale Giftrip.
Il file generale delle idee sta nel repository Giftrip, che da qui non si raggiunge: quando lo si apre, vanno riportate là.

## Dal rilascio del 20/12/2026

- **Schermi larghi.** Oggi il compositore è pensato per il portatile, perché Walter e Manola usano un portatile, a 1366×768 e 1536×864. Su un monitor 16:9 grande, da 1920 in su, le righe potrebbero mostrare 4 o 5 schede invece di 3. Rinviato da Claudio: «mettilo come funzionalità futura».
- **Il «perché» del suggerimento, più ricco.** Oggi la riga del perché usa solo tre fattori del punteggio: gli avvisi che la scelta aggiunge, se la giornata è diversa dai giorni vicini e se viene da una proposta o è una giornata in più. Si potrebbero spiegare anche le cose segnate che contiene e il confronto con le altre giornate possibili («tra 3, è quella con meno avvisi»). Va fatto solo se ogni frase esce dalla logica vera, mai scritta a mano.
- **Comporre partendo dalle preferite, fino in fondo.** Dopo «Componete con le vostre ⭐», mostrare solo le combinazioni rimaste che hanno senso per i giorni ancora vuoti. Serve un motore che ragioni sull'intero viaggio, non giorno per giorno.
- **☆ sulla giornata intera.** Oggi si segnano le singole cose: sentieri, giri, ristoranti e luoghi. Segnare una giornata intera vorrebbe un nuovo tipo di segnata, che il copilota dovrebbe conoscere. Claudio l'ha scartata per questo sito. Per il portale va ripensata insieme al modello delle preferite.
- **Ripetizioni tra giorni, regola generale.** Oggi un sentiero, un giro in moto o il rafting stanno in un giorno solo, mentre i ristoranti possono tornare, con le alternative proposte dal copilota. Nel motore questa regola va scritta una volta sola, nei dati («ripetibile sì o no» per ogni tipo di attività). Non va lasciata nel codice di ogni regalo.
- **Spiegare come funziona.** Ci sono due modi di usare il sito: partire dalle giornate già pronte, oppure dalle proprie preferite. È il valore aggiunto, perché le giornate legano attività, ristoranti, orari e prenotazioni. Nel portale va detto al primo accesso, magari con una guida breve la prima volta.

# Didattica

Portale dei materiali didattici interattivi di Vincenzo Fatigati, organizzati per disciplina.

**Apri il sito:** https://vincenzofatigati.github.io/didattica/

## Discipline

Matematica · Scienze · Filosofia · Storia · Inglese · Scienze umane

## Come aggiungere un materiale

Si modifica un solo file: [`catalogo.js`](catalogo.js). Ogni materiale è una riga così:

```js
{ titolo: "Le percentuali", desc: "Le tre formule e un calcolatore.", tipo: "esercizi",
  link: "https://vincenzofatigati.github.io/matematica-interattiva/percentuali/" },
```

- **titolo**: il nome nella lista
- **desc**: una frase su cosa contiene
- **link**: l'indirizzo della pagina. Può essere un altro sito o una cartella di questa repository (es. `filosofia/hobbes/`)
- **tipo**: simulazione, esercizi, ripasso, quiz, scheda…
- **classe**: facoltativo, es. `"4BSC"`

Per aggiungere una disciplina si copia un blocco `{ nome: ..., colore: ..., materiali: [ ... ] }`. Una disciplina ancora vuota compare con la scritta *In preparazione*.

Si può modificare direttamente da GitHub: apri `catalogo.js`, premi la matita ✏️, cambia, premi **Commit changes**. Il sito si aggiorna in un paio di minuti.

## Siti collegati

- [Matematica interattiva](https://github.com/vincenzofatigati/matematica-interattiva)
- [Scienze naturali](https://github.com/vincenzofatigati/scienze-naturali)

## Licenza

Materiali rilasciati con licenza [Creative Commons BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.it).

---

A cura di **Vincenzo Fatigati**, Liceo Scientifico Statale "B. Cavalieri", Verbania.
Pagine realizzate con l'assistenza di Claude (Anthropic).

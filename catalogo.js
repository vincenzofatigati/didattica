/*
  CATALOGO DEI MATERIALI
  ──────────────────────
  Questo è l'unico file da modificare per aggiungere, togliere o spostare materiali.

  • Per AGGIUNGERE una pagina: copia una riga { ... } dentro la disciplina giusta e cambia i testi.
      titolo  → il nome che compare nella lista
      desc    → una frase breve su cosa contiene
      link    → l'indirizzo della pagina (completo, oppure una cartella di questa repository: "inglese/conditionals/")
      tipo    → una parola: "simulazione", "esercizi", "ripasso", "quiz", "scheda"…
      classe  → facoltativo, es. "4BSC"

  • Per AGGIUNGERE una disciplina: copia un blocco { nome: ..., materiali: [ ... ] }.
      colore  → un colore in formato esadecimale (es. "#2f6fde")
      portale → facoltativo: il sito della disciplina. Se c'è, il titolo della sezione diventa un link con la freccia ↗

  • Una disciplina senza materiali compare comunque, con la scritta "In preparazione".
*/

const DISCIPLINE = [
  {
    nome: "Matematica",
    colore: "#d2343f",
    portale: "https://vincenzofatigati.github.io/matematica-interattiva/",
    materiali: [
      { titolo: "Le percentuali", desc: "Le tre formule, calcolatore passo passo e griglia da 100.", tipo: "esercizi",
        link: "https://vincenzofatigati.github.io/matematica-interattiva/percentuali/" },
      { titolo: "Multipli e divisori", desc: "Rettangoli di piastrelle, divisione con resto, tabella del 100.", tipo: "simulazione",
        link: "https://vincenzofatigati.github.io/matematica-interattiva/multipli-divisori/" },
      { titolo: "MCD e mcm", desc: "Esercizi con correzione: elenchi, scomposizione, problemi.", tipo: "esercizi",
        link: "https://vincenzofatigati.github.io/matematica-interattiva/mcd-mcm/" },
      { titolo: "Quadrato di binomio", desc: "Scopri da dove viene il doppio prodotto, esercitati con la correzione e impara a scomporre il trinomio.", tipo: "simulazione",
        link: "https://vincenzofatigati.github.io/matematica-interattiva/quadrato-binomio/" },
      { titolo: "Somma per differenza", desc: "Scopri perché i prodotti misti si annullano e impara a riconoscere la differenza di quadrati.", tipo: "simulazione",
        link: "https://vincenzofatigati.github.io/matematica-interattiva/somma-differenza/" },
    ],
  },
  {
    nome: "Scienze",
    colore: "#1f8a5b",
    portale: "https://vincenzofatigati.github.io/scienze-naturali/",
    materiali: [
      { titolo: "Keplero e Newton", desc: "Le tre leggi di Keplero e la gravitazione, con esercizi generati a caso.", tipo: "simulazione",
        link: "https://vincenzofatigati.github.io/scienze-naturali/keplero-newton/" },
    ],
  },
  {
    nome: "Filosofia",
    colore: "#7b4fd6",
    materiali: [
      { titolo: "Hobbes – Ripasso", desc: "Stato di natura, contratto e Leviatano: studio guidato e ripasso.", tipo: "ripasso", classe: "4BSC",
        link: "https://vincenzofatigati.github.io/hobbesfilosofia/" },
    ],
  },
  {
    nome: "Storia",
    colore: "#c27a12",
    materiali: [
      { titolo: "Il continente meticcio. L’America del Settecento", desc: "Popoli e culture nell’America del Settecento.", tipo: "video 1 di 3", classe: "4BSC",
        link: "https://drive.google.com/file/d/1-gMNQPlDMBFgSDU_3p_NFwbFdSe2bXyj/view?usp=sharing" },
    ],
  },
  {
    nome: "Inglese",
    colore: "#2f6fde",
    materiali: [
      { titolo: "Conditionals – If clauses", desc: "Zero, first, second e third conditional: regole ed esercizi.", tipo: "esercizi", classe: "4BSC",
        link: "https://vincenzofatigati.github.io/conditionals-4bsc/" },
    ],
  },
  {
    nome: "Scienze umane",
    colore: "#d0457f",
    materiali: [],
  },
  {
    nome: "Scienze motorie",
    colore: "#00695d",
    materiali: [
      { titolo: "Tchoukball in campo", desc: "Segui 11 lezioni animate, arbitra 10 azioni e verifica le regole del gioco a 7 con 12 domande.", tipo: "simulazione",
        link: "tchoukball/" },
    ],
  },
];
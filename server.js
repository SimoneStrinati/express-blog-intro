console.log("Welcome to Server World!");

const express = require('express')
const app = express()
const port = 3000


app.use(express.static("public"));

app.get('/', (req, res) => {
  res.send('Server del mio blog')
});


app.get("/bacheca", (req, res) => {
  
  const posts = [
  {
    title: "I capolavori del manga: da Akira a One Piece",
    description: "Un viaggio tra capolavori che hanno definito i generi, esplorando innovazioni artistiche, temi ricorrenti e l'influenza culturale globale.",
    image: "/fumetti/akira.jpg",
    tags: ["manga", "classici", "analisi"]
  },
  {
    title: "Comics americani: evoluzione del personaggio nell'epoca d'oro",
    description: "Una panoramica sull'evoluzione dei supereroi americani, dai primi fumetti alle stile moderne e alle macro-tendenze narrative.",
    image: "/fumetti/Golden-Age-of-Comics.jpg",
    tags: ["comics", "supereroi", "storia"]
  },
  {
    title: "Dove leggere manga gratis: risorse legali e consigli",
    description: "Guida alle piattaforme legali per leggere manga online, con suggerimenti su abbonamenti, acquisti e accesso a opere classiche.",
    image: "/fumetti/manga.jpg",
    tags: ["manga", "risorse", "legalità"]
  },
  {
    title: "Analisi: stile grafico di Tezuka vs. Oda",
    description: "Confronto tra due maestri del fumetto giapponese: approcci artistici, uso del layout e impatto sul lettore.",
    image: "/fumetti/tezuka.jpeg",
    tags: ["arte", "stile", "giappone"]
  },
  {
    title: "Guida alle sceneggiature di fumetti: script e layout",
    description: "Principi base per creare una sceneggiatura di fumetto, dal breakdown delle scene al dialogo e al ritmo visivo.",
    image: "/fumetti/script fumetto.jpg",
    tags: ["scrittura", "fumetto", "guide"]
  }
];
 res.json(posts);
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})



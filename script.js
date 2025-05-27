// Variabili del gioco
let cuboCorrente = 0; // Indica quale cubo è attivo
let timer; // Timer del gioco
let tempoRimanente = 140; // Tempo rimanente in secondi
let premio = 100000; // Premio iniziale
let giocoAttivo = true; // Stato del gioco
let intervalloDecremento; // Intervallo per il decremento del premio
let ordineRisposte = []; // Array per tenere l'ordine delle risposte
let ultimoCuboSbagliato = 0; // Ultimo cubo sbagliato
let ultimoCuboCorretto = 0; // Ultimo cubo corretto
let cuboPiuLontanoSbagliato = 0; // Cubo più lontano sbagliato
 
// Database delle domande
const domande = [
    {
        domanda: "Quale squadra ha vinto più Champions League?",
        risposte: ["Barcellona", "Real Madrid"],
        rispostaCorretta: 1
    },
    {
        domanda: "Qual è la capitale del Giappone?",
        risposte: ["Osaka", "Tokyo"],
        rispostaCorretta: 1
    },
    {
        domanda: "Quale pittore ha dipinto 'La notte stellata'?",
        risposte: ["Pablo Picasso", "Vincent van Gogh"],
        rispostaCorretta: 1
    },
    {
        domanda: "Qual è il fiume più lungo d'Europa?",
        risposte: ["Danubio", "Volga"],
        rispostaCorretta: 1
    },
    {
        domanda: "Quale pianeta ha il giorno più lungo del sistema solare?",
        risposte: ["Venere", "Mercurio"],
        rispostaCorretta: 0
    },
    {
        domanda: "Quale squadra ha vinto il Mondiale 2006?",
        risposte: ["Francia", "Italia"],
        rispostaCorretta: 1
    },
    {
        domanda: "Qual è l'elemento chimico più abbondante nell'universo?",
        risposte: ["Elio", "Idrogeno"],
        rispostaCorretta: 1
    },
    {
        domanda: "In quale anno è stato inventato il World Wide Web?",
        risposte: ["1989", "1991"],
        rispostaCorretta: 0
    },
    {
        domanda: "Quale squadra ha vinto più scudetti in Serie A?",
        risposte: ["Inter", "Juventus"],
        rispostaCorretta: 1
    },
    {
        domanda: "Quale scienziato ha formulato la teoria della relatività?",
        risposte: ["Niels Bohr", "Albert Einstein"],
        rispostaCorretta: 1
    },
    {
        domanda: "Quale è il browser web più utilizzato al mondo?",
        risposte: ["Firefox", "Chrome"],
        rispostaCorretta: 1
    },
    {
        domanda: "Quale artista ha dipinto la Cappella Sistina?",
        risposte: ["Leonardo da Vinci", "Michelangelo"],
        rispostaCorretta: 1
    },
    {
        domanda: "Quale squadra ha vinto più Coppe dei Campioni/Champions League consecutive?",
        risposte: ["Ajax", "Real Madrid"],
        rispostaCorretta: 1
    },
    {
        domanda: "Qual è il record mondiale di salto in alto maschile?",
        risposte: ["2.45 metri", "2.39 metri"],
        rispostaCorretta: 0
    },
    {
        domanda: "Quale è il sistema operativo più utilizzato al mondo?",
        risposte: ["Windows", "macOS"],
        rispostaCorretta: 0
    },
    {
        domanda: "Quale squadra ha vinto il Mondiale 2014?",
        risposte: ["Argentina", "Germania"],
        rispostaCorretta: 1
    },
    {
        domanda: "Quale è il social network più utilizzato al mondo?",
        risposte: ["Instagram", "Facebook"],
        rispostaCorretta: 1
    },
    {
        domanda: "Quale è il paese più grande del mondo per superficie?",
        risposte: ["Canada", "Russia"],
        rispostaCorretta: 1
    },
    {
        domanda: "Quale è il linguaggio di programmazione più utilizzato al mondo?",
        risposte: ["Python", "JavaScript"],
        rispostaCorretta: 1
    },
    {
        domanda: "Quale è il continente più popoloso del mondo?",
        risposte: ["Africa", "Asia"],
        rispostaCorretta: 1
    },
    {
        domanda: "Quale è la montagna più alta d'Europa?",
        risposte: ["Monte Bianco", "Monte Elbrus"],
        rispostaCorretta: 1
    }
];
 
// Inizializza il gioco
function inizializzaGioco() {
    // Resetta tutte le variabili
    cuboCorrente = 0;
    ultimoCuboSbagliato = 0;
    ultimoCuboCorretto = 0;
    cuboPiuLontanoSbagliato = 0;
    tempoRimanente = 140;
    premio = 100000;
    giocoAttivo = true;
   
    // Crea l'ordine casuale delle risposte per ogni domanda
    ordineRisposte = domande.map(() => Math.random() < 0.5);
 
    // Crea i cubi
    creaCubi();
   
    // Mostra la prima domanda
    aggiornaDomanda();
   
    // Avvia il timer
    avviaTimer();
   
    // Nascondi i pulsanti
    document.querySelector('.freeze').style.display = 'none';
    document.querySelector('.rigioca').style.display = 'none';
   
    // Resetta il premio
    document.querySelector('.valore').textContent = '€100.000';
    document.querySelector('.valore').classList.remove('decrementing', 'frozen');
}
 
// Crea i cubi
function creaCubi() {
    const contenitoreCubi = document.querySelector('.cubi'); // Seleziona il contenitore dei cubi
    contenitoreCubi.innerHTML = ''; // Pulisci il contenitore
    for (let i = 0; i < 21; i++) { // Crea 21 cubi
        const cubo = document.createElement('div'); // Crea un nuovo div
        cubo.className = 'cubo'; // Aggiunge la classe cubo
        contenitoreCubi.appendChild(cubo); // Aggiunge il cubo al contenitore
    }
}
 
// Aggiorna la domanda corrente
function aggiornaDomanda() {
    const domanda = domande[cuboCorrente]; // Prende la domanda corrente
    document.querySelector('.domanda h2').textContent = domanda.domanda; // Aggiorna il testo della domanda
    const pulsanti = document.querySelectorAll('.risposta'); // Seleziona i pulsanti delle risposte
   
    // Usa l'ordine delle risposte salvato
    const ordineCasuale = ordineRisposte[cuboCorrente];
   
    // Imposta il testo delle risposte
    pulsanti[0].textContent = domanda.risposte[ordineCasuale ? 0 : 1];
    pulsanti[1].textContent = domanda.risposte[ordineCasuale ? 1 : 0];
   
    // Imposta quale risposta è quella corretta
    pulsanti[0].setAttribute('data-corretta', (ordineCasuale ? 0 : 1) === domanda.rispostaCorretta);
    pulsanti[1].setAttribute('data-corretta', (ordineCasuale ? 1 : 0) === domanda.rispostaCorretta);
}
 
// Avvia il timer
function avviaTimer() {
    timer = setInterval(() => { // Crea un intervallo
        tempoRimanente--; // Decrementa il tempo
        document.querySelector('.timer').textContent = tempoRimanente; // Aggiorna il display
        if (tempoRimanente <= 0) { // Se il tempo è scaduto
            clearInterval(timer); // Ferma il timer
            avviaDecrementoPremio(); // Avvia il decremento del premio
        }
    }, 1000); // Ogni secondo
}
 
// Avvia il decremento del premio
function avviaDecrementoPremio() {
    const valorePremio = document.querySelector('.valore'); // Seleziona il display del premio
    valorePremio.classList.add('decrementing'); // Aggiunge la classe per l'effetto visivo
    intervalloDecremento = setInterval(() => { // Crea un intervallo
        if (premio > 0) { // Se il premio è maggiore di zero
            premio -= 2000; // Decrementa il premio di 2000€
            valorePremio.textContent = '€' + premio; // Aggiorna il display
            if (premio <= 30000) {
                document.querySelector('.freeze').style.display = 'block';
           } else {
                document.querySelector('.freeze').style.display = 'none';
             }
            if (premio <= 0) { // Se il premio è esaurito
                fineGioco(false); // Termina il gioco
            }
        }
    }, 1000); // Ogni secondo
}
 
 
function gestisciFreeze() {
    if (!giocoAttivo) return; // Se il gioco non è attivo, esci

    // Controlla se il premio è inferiore a 30.000
    if (premioCorrente >= 30000) return;

    // Ferma il decremento del premio
    clearInterval(intervalloDecremento);
    document.querySelector('.valore').classList.add('frozen');

    // Resetta il gioco alle domande
    cuboCorrente = 0;

    // Resetta i cubi a blu
    const cubi = document.querySelectorAll('.cubo');
    for (let i = 0; i < cubi.length; i++) {
        cubi[i].className = 'cubo';
    }

    // Aggiorna la domanda
    aggiornaDomanda();

    // Disabilita il pulsante freeze
    this.disabled = true;
}

// Gestisce il click su una risposta
function gestisciRisposta(isCorretta) {
    if (!giocoAttivo) return; // Se il gioco non è attivo, esci
   
    // Se il premio è congelato e la risposta è giusta (quella che non devi scegliere), perdi
    if (document.querySelector('.valore').classList.contains('frozen') && isCorretta) {
        fineGioco(false);
        return;
    }
   
    const cubi = document.querySelectorAll('.cubo');
   
    if (!isCorretta) { // Se la risposta è sbagliata (quella che devi scegliere)
        // Colora di verde tutti i cubi fino a quello corrente
        for (let i = 0; i <= cuboCorrente; i++) {
            cubi[i].className = 'cubo correct';
        }
       
        cuboCorrente++; // Passa al cubo successivo
       
        if (cuboCorrente === domande.length) { // Se hai completato tutte le domande
            fineGioco(true); // Termina il gioco con vittoria
        } else { // Altrimenti
            aggiornaDomanda(); // Aggiorna la domanda
        }
    } else { // Se la risposta è giusta (quella che non devi scegliere)
        // Prima colora i cubi precedenti di arancione
        for (let i = 0; i < cuboCorrente; i++) {
            cubi[i].className = 'cubo orange';
        }
       
        // Poi colora il cubo corrente di rosso
        cubi[cuboCorrente].className = 'cubo wrong';
       
        // Aspetta un momento prima di resettare
        setTimeout(() => {
            // Resetta tutti i cubi a blu
            for (let i = 0; i < cubi.length; i++) {
                cubi[i].className = 'cubo';
            }
           
            cuboCorrente = 0; // Torna al primo cubo
            aggiornaDomanda(); // Aggiorna la domanda
        }, 1000);
    }
}
 
// Resetta i cubi
function resettaCubi() {
    const cubi = document.querySelectorAll('.cubo'); // Seleziona tutti i cubi
    for (let i = 0; i < cubi.length; i++) { // Per ogni cubo
        if (i < cuboCorrente) { // Se è prima del cubo corrente
            cubi[i].className = 'cubo yellow'; // Diventa giallo
        } else if (i === cuboCorrente) { // Se è il cubo corrente
            cubi[i].className = 'cubo wrong'; // Diventa rosso
        } else { // Altrimenti
            cubi[i].className = 'cubo'; // Torna blu
        }
    }
}
 
// Termina il gioco
function fineGioco(vittoria) {
    giocoAttivo = false; // Disattiva il gioco
    clearInterval(timer); // Ferma il timer
    clearInterval(intervalloDecremento); // Ferma il decremento del premio
    if (vittoria) { // Se il giocatore ha vinto
        alert('Hai vinto! Il tuo montepremi è di €' + premio); // Mostra il messaggio di vittoria
    } else { // Se il giocatore ha perso
        alert('Hai perso!'); // Mostra il messaggio di sconfitta
    }
    document.querySelector('.rigioca').style.display = 'block'; // Mostra il pulsante rigioca
}
 
// Aggiunge gli event listener
document.addEventListener('DOMContentLoaded', () => {
    inizializzaGioco(); // Inizializza il gioco
    document.querySelectorAll('.risposta').forEach(pulsante => { // Per ogni pulsante risposta
        pulsante.addEventListener('click', () => { // Aggiunge l'evento click
            const isCorretta = pulsante.getAttribute('data-corretta') === 'true'; // Controlla se è la risposta corretta
            gestisciRisposta(isCorretta); // Gestisce la risposta
        });
    });
    document.querySelector('.freeze').addEventListener('click', gestisciFreeze); // Aggiunge l'evento al pulsante freeze
    document.querySelector('.rigioca').addEventListener('click', () => { // Aggiunge l'evento al pulsante rigioca
        location.reload(); // Ricarica la pagina
    });
});

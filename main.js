
let num1 = Number(prompt("Inserisci il primo numero:"));
let num2 = Number(prompt("Inserisci il secondo numero:"));


 // operazioni
let somma = num1 + num2;
let sottrazione = num1 - num2;
let moltiplicazione = num1 * num2;
let divisione = num2 !== 0 ? (num1 / num2) : "Impossibile dividere per zero";
// Potenza di ciascuno preso separatamente (es. elevati al quadrato)
let potenza1 = Math.pow(num1, 2); 
let potenza2 = Math.pow(num2, 2);


console.log(`Con i numeri ${num1} e ${num2} abbiamo:
    - Somma: ${somma}
    - Sottrazione: ${sottrazione}
    - Moltiplicazione: ${moltiplicazione}
    - Divisione: ${divisione}
    - Quadrato del primo: ${potenza1}
    - Quadrato del secondo: ${potenza2}`);
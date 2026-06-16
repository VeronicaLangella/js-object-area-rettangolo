# Esercizio 
Crea un oggetto che rappresenti un rettangolo con larghezza e altezza. Aggiungi un metodo che calcoli e restituisca l'area. Mostra il risultato a console.


## Descrizione
- Larghezza
- Altezza
- Calcolo Area

## Codifica
``` js
const rettangolo = {
    larghezza: 30,
    altezza: 15,
    calcArea() {
        return this.larghezza * this.altezza;
    },

};
console.log(rettangolo);
console.log(rettangolo.calcArea());

```
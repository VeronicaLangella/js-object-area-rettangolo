console.log("script caricato");

const rettangolo = {
    larghezza: 30,
    altezza: 15,
    calcArea() {
        return this.larghezza * this.altezza;
    },

};
console.log(rettangolo);
console.log(rettangolo.calcArea());


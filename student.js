export class Student {
    constructor(jmeno, dny) {
        this.jmeno = jmeno;
        this.dny = dny;
    }

    popis() {
        return `Student: ${this.jmeno}, zbývá: ${this.dny} dnů studia zdarma`;
    }

    odecti(odecet) {
        this.dny = this.dny - odecet;
        if (this.dny < 0) this.dny = 0;
    }
}
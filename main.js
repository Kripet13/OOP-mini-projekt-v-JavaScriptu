import { Student } from './student.js';

const k1 = new Student("Franta Novák", 1460);

console.log(k1.popis());

k1.odecti(725);

console.log("Po odečtení:");
console.log(k1.popis());
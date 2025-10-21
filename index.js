let wartosczamowienia =110;
let liczbaproduktow = 10;
let klientpowyzej5= true;
let kodpromocyjny = false;

wartosczamowienia = wartosczamowienia || 0;

let darmowadostawa = wartosczamowienia >= 100 && klientpowyzej5;
let rabat = (kodpromocyjny || liczbaproduktow >5) ?0.10:0;

let porabacie = wartosczamowienia * (1-rabat);
let kosztdostawy = darmowadostawa ? 0 :15;
let koncowa = porabacie + kosztdostawy;
koncowa = Math.round(koncowa*100)/100;
console.log(koncowa);

console.log(wartosczamowienia);
console.log(darmowadostawa);
console.log(kosztdostawy);
console.log(koncowa);


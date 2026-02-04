/*10) Parking Fee
Calculate parking fee:
- First 2 hours = 10 EGP total
- Each extra hour = 5 EGP
- Add 14% VAT
Example: 5 hours → 10 + (3×5)=25 → VAT=28.5 */

let price = 5;
let hour = 2;
let basePrice;
let totalPirce;
let vat;
let howManyHour = confirm(" 2 hour or more ??! if more enter yes ");
if (howManyHour) {
  hour = +prompt("enter hour do you want");
}
basePrice = price * hour;
vat = basePrice * 0.14;
totalPirce = basePrice + vat;
console.log(` base Price : ${basePrice} $`);
console.log(` amount of vat .14:  ${vat} $`);

console.log(` total price after vat:   ${totalPirce} $`);

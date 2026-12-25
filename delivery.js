// delivery.js - ში გამოვთვლით მიტანის საფასურს
// მიტანის საფასური უფასოა 50 ლარზე მეტ შეკვეთებზე
// 3 ლარის შემთხვევაში, ყოველ კილომეტრზე 0.5


// ძირითადი მონაცემები

const orderTotal = 11002;
const distanceKm = 167;
const isMember = false;


// გამოთვლა

const standardFee = 11 + distanceKm * 99;
let deliveryFee;

if (isMember || orderTotal >= 50) {
    deliveryFee = 0;
} else {
    deliveryFee = standardFee;
}

// საბოლოო შედეგი

console.log(
    `Your order costs ${orderTotal} GEL, 
    delivery costs ${deliveryFee} GEL, 
    and the total is ${orderTotal + deliveryFee} GEL.`

);


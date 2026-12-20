const massage = 1000;
const bani = 10000;
const pilling = 100;
const pool = 1000;
const naiMassage = 999;

let totalPrice = 0;

const massageCount = document.querySelector("#massageCount");
const baniCount = document.querySelector("#baniCount");
const pillingCount = document.querySelector("#pillingCount");
const poolCount = document.querySelector("#poolCount");
const naiMassageCount = document.querySelector("#naiMassageCount");

const button = document.querySelector("#calculateButton");
const result = document.querySelector("#result");

button.addEventListener("click", function() {
    const count1 = Number(massageCount.value);
    const count2 = Number(baniCount.value);
    const count3 = Number(pillingCount.value);
    const count4 = Number(poolCount.value);
    const count5 = Number(naiMassageCount.value);

    totalPrice = (count1 * massage) + (count2 * bani) + (count3 * pilling) + (count4 * pool) + (count5 * naiMassage);
    localStorage.setItem("totalPrice", totalPrice);
    result.textContent = `Итого: ${totalPrice} руб.`;
});

const paymentButton1 = document.querySelector("#pay1");
const paymentButton2 = document.querySelector("#pay2");
const paymentButton3 = document.querySelector("#pay3");

paymentButton1.addEventListener("click", function() {
    window.location.href = "net_oplati.html";
});

paymentButton2.addEventListener("click", function() {
    window.location.href = "net_oplati.html";
});

paymentButton3.addEventListener("click", function() {
    window.location.href = "oplata.html";
});
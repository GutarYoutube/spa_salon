const totalPriceSave = Number(localStorage.getItem("totalPrice"));

const priceElement = document.querySelector("#resultOplata");

priceElement.textContent = "Итого к оплате: " + totalPriceSave + " руб.";
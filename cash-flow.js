const choices = document.querySelector(".cash-choices");
const balanceRows = document.querySelectorAll(".cash-balances li");
const result = document.getElementById("cash-result");
const yen = new Intl.NumberFormat("ja-JP");

choices.addEventListener("change", (event) => {
  const receiptWeek = Number(event.target.value);
  const payments = [300, 160, 0];
  let balance = 400;
  const balances = payments.map((payment, index) => {
    balance += (index + 1 === receiptWeek ? 500 : 0) - payment;
    return balance;
  });
  const minimum = Math.min(...balances);

  balanceRows.forEach((row, index) => {
    const value = balances[index];
    row.querySelector(".cash-value").textContent = yen.format(value) + "万円";
    row.classList.toggle("cash-negative", value < 0);
    row.querySelector(".cash-bar").style.setProperty("--bar-width", Math.abs(value) / 7 + "%");
  });

  const weeks = balances.flatMap((value, index) => value === minimum ? [index + 1 + "週目"] : []);
  const shortage = minimum < 0 ? "（" + yen.format(-minimum) + "万円不足）" : "（不足なし）";
  result.textContent = "最も少ない週末残高は" + weeks.join("・") + "の" + yen.format(minimum) + "万円" + shortage + "。";
});

choices.hidden = false;

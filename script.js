/* --Business Logic-- */

class BankAccount {
  constructor() {
    this.balance = 0;
    this.transactions = [];
  }

  deposit(amount) {
    if (amount <= 0) {
      return { ok: false, msg: "Deposit amount must be greater than zero." };
    }

    this.balance += amount;

    this.transactions.push({
      id: crypto.randomUUID(),
      type: "deposit",
      amount,
    });

    return { ok: true, msg: `Deposit of $${amount} successful.` };
  }

  withdraw(amount) {
    if (amount <= 0 || amount > this.balance) {
      return { ok: false, msg: "Insufficient balance or invalid amount." };
    }

    this.balance -= amount;

    this.transactions.push({
      id: crypto.randomUUID(),
      type: "withdraw",
      amount,
    });

    return { ok: true, msg: `Withdrawal of $${amount} successful.` };
  }

  checkBalance() {
    return `Current balance: $${this.balance}`;
  }
}

/*--UI Layer--*/

const modal = document.getElementById("modal");
const dashboard = document.getElementById("dashboard");
const nameField = document.getElementById("username");
const userName = document.getElementById("name");
const userBalance = document.getElementById("balance");
const amountInput = document.getElementById("amount");
const depositBtn = document.querySelector("#deposit");
const withdrawBtn = document.querySelector("#withdraw");
const createBtn = document.getElementById("account");
const filterSelect = document.getElementById("filter");

const tableBody = document.querySelector("#transactionTable tbody");
const msgBox = document.getElementById("msgBox");

let myAccount;

/* Show 3 second message */
function showMessage(text, type) {
  msgBox.textContent = text;
  msgBox.className = "";
  msgBox.classList.add("show", type);

  setTimeout(() => {
    msgBox.classList.remove("show");
  }, 3000);
}

/* Create account */
createBtn.addEventListener("click", () => {
  const name = nameField.value.trim();

  if (!name) {
    showMessage("Name is required.", "error");
    return;
  }

  myAccount = new BankAccount();
  userName.textContent = name;

  modal.style.display = "none";
  dashboard.style.display = "block";
  updateUI();

  showMessage("Account created.", "success");
});

/* Deposit */
depositBtn.addEventListener("click", () => {
  const amount = Number(amountInput.value);

  const result = myAccount.deposit(amount);
  amountInput.value = "";
  updateUI();

  showMessage(result.msg, result.ok ? "success" : "error");
});

/* Withdraw */
withdrawBtn.addEventListener("click", () => {
  const amount = Number(amountInput.value);

  const result = myAccount.withdraw(amount);
  amountInput.value = "";
  updateUI();

  showMessage(result.msg, result.ok ? "success" : "error");
});

/* Filter handling */
filterSelect.addEventListener("change", updateUI);

/* Update UI */
function updateUI() {
  userBalance.textContent = `$${myAccount.balance}`;

  const filter = filterSelect.value;

  let filtered = myAccount.transactions;

  if (filter !== "all") {
    filtered = filtered.filter((t) => t.type === filter);
  }

  renderTable(filtered);
}

/* Render table */
function renderTable(list) {
  tableBody.innerHTML = "";

  [ ...list].reverse().forEach((entry) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${entry.id}</td>
      <td>${entry.type}</td>
      <td>$${entry.amount}</td>
    `;
    row.classList.add(entry.type);

    tableBody.appendChild(row);
  });
}

const transactions = getTransactions();

const balanceEl =
    document.getElementById("total-balance");

const incomeEl =
    document.getElementById("total-income");

const expenseEl =
    document.getElementById("total-expense");

let income = 0;
let expense = 0;

transactions.forEach(tx => {

    if (tx.type === "income") {
        income += tx.amount;
    } else {
        expense += tx.amount;
    }
});

const balance = income - expense;

if (balanceEl) {
    balanceEl.innerText = `₹${balance}`;
}

if (incomeEl) {
    incomeEl.innerText = `₹${income}`;
}

if (expenseEl) {
    expenseEl.innerText = `₹${expense}`;
}
// Spending By Category Chart

const expenseCategories = {};

transactions.forEach(tx => {

    if (tx.type === "expense") {

        if (!expenseCategories[tx.category]) {
            expenseCategories[tx.category] = 0;
        }

        expenseCategories[tx.category] += tx.amount;
    }
});



const spendingCanvas =
    document.getElementById("spendingChart");

if (spendingCanvas) {

    new Chart(spendingCanvas, {

        type: "doughnut",

        data: {

            labels: Object.keys(expenseCategories),

            datasets: [{
                data: Object.values(expenseCategories)
            }]
        }
    });
}



// Monthly Overview

const monthlyCanvas =
    document.getElementById("monthlyChart");

if (monthlyCanvas) {

    new Chart(monthlyCanvas, {

        type: "bar",

        data: {

            labels: ["Income", "Expenses"],

            datasets: [{
                data: [income, expense]
            }]
        }
    });
}
const breakdown =
    document.getElementById("category-breakdown");

if (breakdown) {

    breakdown.innerHTML = "";

    for (let category in expenseCategories) {

        breakdown.innerHTML += `

            <div class="category-row">

                <span>${category}</span>

                <span>₹${expenseCategories[category]}</span>

            </div>
        `;
    }
}
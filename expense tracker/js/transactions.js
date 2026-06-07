let transactions = getTransactions();

let currentType = "expense";

const form = document.getElementById("transaction-form");
const txList = document.getElementById("transaction-list");
const txCount = document.getElementById("tx-count");

window.addEventListener("DOMContentLoaded", () => {

    renderTransactions();

    const today = new Date().toISOString().split("T")[0];

    const dateInput = document.getElementById("tx-date");

    if (dateInput) {
        dateInput.value = today;
    }
});

function setType(type) {

    currentType = type;

    document.getElementById("type-expense")
        .classList.remove("active");

    document.getElementById("type-income")
        .classList.remove("active");

    document.getElementById(`type-${type}`)
        .classList.add("active");
}

function openModal() {

    document.getElementById("transaction-modal")
        .classList.add("open");

    document.getElementById("modal-overlay")
        .classList.add("open");
}

function closeModal() {

    document.getElementById("transaction-modal")
        .classList.remove("open");

    document.getElementById("modal-overlay")
        .classList.remove("open");
}

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const name =
        document.getElementById("tx-name").value;

    const amount =
        parseFloat(document.getElementById("tx-amount").value);

    const date =
        document.getElementById("tx-date").value;

    const category =
        document.getElementById("tx-category").value;

    const notes =
        document.getElementById("tx-notes").value;

    const transaction = {
        id: Date.now(),
        type: currentType,
        name,
        amount,
        date,
        category,
        notes
    };

    transactions.push(transaction);

    saveTransactions(transactions);

    renderTransactions();

    form.reset();

    closeModal();
});

function renderTransactions() {

    if (!txList) return;

    txList.innerHTML = "";

    if (transactions.length === 0) {

        txList.innerHTML = `
            <div class="empty-state">
                <h3>No Transactions Yet</h3>
            </div>
        `;

        return;
    }

    transactions.reverse().forEach(transaction => {

        const div = document.createElement("div");

        div.classList.add("transaction-item");

        div.innerHTML = `
            <div class="tx-info">
                <h4>${transaction.name}</h4>
                <p>${transaction.category} • ${transaction.date}</p>
            </div>

            <div class="tx-right">
                <span class="${transaction.type === "income"
                ? "income-text"
                : "expense-text"
            }">

                    ${transaction.type === "income"
                ? "+"
                : "-"
            }₹${transaction.amount}

                </span>

                <button class="btn btn-danger btn-sm"
                onclick="deleteTransaction(${transaction.id})">

                Delete
                </button>
            </div>
        `;

        txList.appendChild(div);
    });

    txCount.innerText =
        `${transactions.length} transactions`;
}

function deleteTransaction(id) {

    transactions =
        transactions.filter(tx => tx.id !== id);

    saveTransactions(transactions);

    renderTransactions();
}
const searchInput =
    document.getElementById("search-input");

if (searchInput) {

    searchInput.addEventListener("input", () => {

        const value =
            searchInput.value.toLowerCase();

        const filtered =
            transactions.filter(tx =>
                tx.name.toLowerCase().includes(value)
            );

        renderFilteredTransactions(filtered);
    });
}



function renderFilteredTransactions(data) {

    txList.innerHTML = "";

    data.forEach(transaction => {

        const div =
            document.createElement("div");

        div.classList.add("transaction-item");

        div.innerHTML = `

            <div class="tx-info">
                <h4>${transaction.name}</h4>
                <p>${transaction.category} • ${transaction.date}</p>
            </div>

            <div class="tx-right">

                <span class="${transaction.type === "income"
                ? "income-text"
                : "expense-text"
            }">

                    ${transaction.type === "income"
                ? "+"
                : "-"
            }

                    ₹${transaction.amount}

                </span>

            </div>
        `;

        txList.appendChild(div);
    });
}
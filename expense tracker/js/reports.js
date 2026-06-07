const transactions = getTransactions();



// Totals

let income = 0;
let expense = 0;

let biggestExpense = null;



transactions.forEach(transaction => {

    const amount =
        Number(transaction.amount);

    if (transaction.type === "income") {

        income += amount;

    } else {

        expense += amount;

        if (
            !biggestExpense ||
            amount > biggestExpense.amount
        ) {
            biggestExpense = transaction;
        }
    }
});



const savings =
    income - expense;



// Report Cards

document.getElementById("report-income")
    .innerText = `₹${income}`;

document.getElementById("report-expense")
    .innerText = `₹${expense}`;

document.getElementById("report-savings")
    .innerText = `₹${savings}`;

document.getElementById("report-top-cat")
    .innerText =
    biggestExpense
        ? biggestExpense.category
        : "—";



// Expense Distribution Chart

const categoryTotals = {};

transactions.forEach(transaction => {

    if (transaction.type === "expense") {

        if (!categoryTotals[transaction.category]) {

            categoryTotals[transaction.category] = 0;
        }

        categoryTotals[transaction.category] +=
            Number(transaction.amount);
    }
});



const donutCanvas =
    document.getElementById("donutChart");

if (donutCanvas) {

    new Chart(donutCanvas, {

        type: "doughnut",

        data: {

            labels:
                Object.keys(categoryTotals),

            datasets: [{

                data:
                    Object.values(categoryTotals)
            }]
        }
    });
}



// Income vs Expense Trend

const trendCanvas =
    document.getElementById("trendChart");

if (trendCanvas) {

    new Chart(trendCanvas, {

        type: "bar",

        data: {

            labels: [
                "Income",
                "Expenses",
                "Savings"
            ],

            datasets: [{

                label: "Overview",

                data: [
                    income,
                    expense,
                    savings
                ]
            }]
        }
    });
}



// Category Stats

const statsList =
    document.getElementById("category-stats-list");

if (statsList) {

    statsList.innerHTML = "";

    for (let category in categoryTotals) {

        statsList.innerHTML += `

            <div class="category-row">

                <span>${category}</span>

                <span>
                    ₹${categoryTotals[category]}
                </span>

            </div>
        `;
    }
}



// Monthly Summary Table

const monthlyTable =
    document.getElementById("monthly-table-body");

if (monthlyTable) {

    monthlyTable.innerHTML = `

        <tr>
            <td>This Month</td>
            <td>₹${income}</td>
            <td>₹${expense}</td>
            <td>₹${savings}</td>
            <td>

                ${income > 0
            ? ((savings / income) * 100)
                .toFixed(1)
            : 0
        }%

            </td>
        </tr>
    `;
}
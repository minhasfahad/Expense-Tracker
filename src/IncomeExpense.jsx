import React from 'react';

export default function IncomeExpense({ transactions }) {
  let income = 0;
  let expense = 0;

  for (let i = 0; i < transactions.length; i++) {
    const amt = Number(transactions[i].amount);
    if (amt > 0) income += amt;
    else if (amt < 0) expense += amt;
  }

  expense = Math.abs(expense);

  return (
    <div className="cards">
      <div className="income">
        <h4>INCOME</h4>
        <p style={{ color: "green", fontSize: "1.3rem", textAlign: "center" }}>
          ${income.toFixed(2)}
        </p>
      </div>
      <span className='border'></span>
      <div className="expense">
        <h4>EXPENSE</h4>
        <p style={{ color: "red", fontSize: "1.3rem", textAlign: "center" }}>
          ${expense.toFixed(2)}
        </p>
      </div>
    </div>
  );
}

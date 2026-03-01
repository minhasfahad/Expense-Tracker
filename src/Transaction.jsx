import React from "react";

export default function Transaction({ transaction, deleteTransaction }) {
  const sign = transaction.amount > 0 ? "+" : "-";

  return (
    <div className="history">
      <li className={transaction.amount > 0 ? "plus" : "minus"}>
        <button
          className={`${transaction.amount < 0 ? "red" : "green"} delete-btn`}
          onClick={() => deleteTransaction(transaction.id)}
        >
          X
        </button>
        {transaction.text}
        <span>
          {sign}

          {Math.abs(transaction.amount)}
        </span>
      </li>
    </div>
  );
}

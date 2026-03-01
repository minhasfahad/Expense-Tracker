import React from "react";
import Transaction from "./Transaction";

export default function History({ transactions, deleteTransaction }) {
  return (
    <div>
      <h3>History</h3>
      <hr />
      <ul className="transction-list">
        {transactions.map((transaction) => (
          <Transaction
            key={transaction.id}
            transaction={transaction}
            deleteTransaction={deleteTransaction}
          />
        ))}
      </ul>
    </div>
  );
}

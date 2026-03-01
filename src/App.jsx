import { useState } from "react";
import "./App.css";
import Balance from "./Balance";
import IncomeExpense from "./IncomeExpense";
import History from "./History";
import AddTransaction from "./AddTransaction";

function App() {
  const [transactions, setTransactions] = useState([]);

  // Add new transaction
  function addTransaction(newTransaction) {
    setTransactions([newTransaction, ...transactions]);
  }

  // Delete transaction
  function deleteTransaction(id) {
    setTransactions(transactions.filter((t) => t.id !== id));
  }

  return (
    <div className="main">
      <div className="heading">
        <h1>Expense Tracker</h1>
      </div>

      <Balance transactions={transactions} />
      <IncomeExpense transactions={transactions} />
      <History
        transactions={transactions}
        deleteTransaction={deleteTransaction}
      />
      <AddTransaction addTransaction={addTransaction} />
    </div>
  );
}

export default App;

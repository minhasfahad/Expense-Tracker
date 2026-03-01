import React, { useState } from "react";

export default function AddTransaction({ addTransaction }) {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (text.trim() === "" || amount.trim() === "") {
      alert("Please enter text and amount");
      return;
    }

    const newTransaction = {
      id: Date.now(),
      text,
      amount: Number(amount)
    };

    addTransaction(newTransaction);

    setText("");
    setAmount("");
  };

  return (
    <div className="add-transaction">
      <h3>Add new transaction</h3>
      <hr/>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Text</label>
          <br/>
          <input
            type="text"
            id="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter text..."
          />
        </div>
        <div>
          <label>
            Amount <br />
            (negative - expense, positive - income)
          </label>
          <input
            type="number"
            id="amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount..."
          />
        </div>
        <button className="btn">Add transaction</button>
      </form>
    </div>
  );
}

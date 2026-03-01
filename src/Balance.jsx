import React from 'react';

export default function Balance({ transactions }) {
  let total_balance = 0;

  for (let i = 0; i < transactions.length; i++) {
    total_balance += Number(transactions[i].amount);
  }

  return (
    <div className='balance'>
      <h4>YOUR BALANCE</h4>
      <h1>${total_balance.toFixed(2)}</h1>
    </div>
  );
}

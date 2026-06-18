import React, { useState } from 'react'

function Counter() {

  const [count, setCount] = useState(1)
  const [amount, setAmount] = useState(1)

  const totalAmount = count * amount

  return (
    <div className="calculator-card">
      <p className="eyebrow">React Redux Calculator</p>
      <h1 className="total-value">{totalAmount}</h1>
      <p className="subtitle">Total Amount</p>

      <div className="field-group">
        <label htmlFor="count">Count</label>
        <input
          id="count"
          type="number"
          min="0"
          value={count}
          onChange={(e) => setCount(Number(e.target.value))}
        />
      </div>

      <div className="field-group">
        <label htmlFor="amount">Amount</label>
        <input
          id="amount"
          type="number"
          min="0"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
        />
      </div>

      <div className="formula-box">
        {count} x {amount} = {totalAmount}
      </div>
    </div>
  )
}

export default Counter
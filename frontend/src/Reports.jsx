
import "./Reports.css";

function Reports({ TotalIncome, TotalExpense, AvailableBalance, Transaction }) {

  const groceries = Transaction
    .filter(item => item.envelope === "Groceries" && item.type === "Expense")
    .reduce((total, item) => total + Number(item.amount), 0);

  const gas = Transaction
    .filter(item => item.envelope === "Gas" && item.type === "Expense")
    .reduce((total, item) => total + Number(item.amount), 0);

  const petrol = Transaction
    .filter(item => item.envelope === "Petrol" && item.type === "Expense")
    .reduce((total, item) => total + Number(item.amount), 0);

  return (
    <div className="reports-page">

      <h1>Reports</h1>
      <p>Check your income and expenses.</p>

      <div className="report-cards">

        <div className="report-card income-card">
          <div className="card-icon">↗</div>
          <h3>Total Income</h3>
          <h2>{TotalIncome}</h2>
          <span className="card-label">Your total earnings</span>
        </div>

        <div className="report-card expense-card">
          <div className="card-icon">↘</div>
          <h3>Total Expense</h3>
          <h2>{TotalExpense}</h2>
          <span className="card-label">Your total spending</span>
        </div>

        <div className="report-card balance-card">
          <div className="card-icon">◈</div>
          <h3>Remaining Balance</h3>
          <h2>{AvailableBalance}</h2>
          <span className="card-label">Money available</span>
        </div>

      </div>

      <div className="report-section">
        <div className="section-heading">
          <div>
            <h2>Envelope Spending</h2>
            <p>Track where your money goes</p>
          </div>
          <span className="section-icon">✉</span>
        </div>

        <div className="envelope-row">
          <span><span className="envelope-icon">🛒</span> Groceries</span>
          <strong>{groceries}</strong>
        </div>

        <div className="envelope-row">
          <span><span className="envelope-icon">⛽</span> Gas</span>
          <strong>{gas}</strong>
        </div>

        <div className="envelope-row">
          <span><span className="envelope-icon">🚗</span> Petrol</span>
          <strong>{petrol}</strong>
        </div>
      </div>

      <div className="report-section">
        <div className="section-heading">
          <div>
            <h2>Recent Transactions</h2>
            <p>Your latest 5 transactions</p>
          </div>
          <span className="section-icon">↔</span>
        </div>

        {Transaction.slice(0, 5).map(item => (
          <div className="report-transaction" key={item.id}>
            <div className="transaction-info">
              <span className="transaction-icon">
                {item.type === "Income" ? "↗" : "↘"}
              </span>
              <div>
                <strong>{item.payee}</strong>
                <span>{item.type}</span>
              </div>
            </div>

            <strong className={item.type === "Income" ? "income-amount" : "expense-amount"}>
              {item.type === "Income" ? "+" : "-"}{item.amount}
            </strong>
          </div>
        ))}

      </div>

    </div>
  );
}

export default Reports;
import './index.css'

const MoneyDetails = props => {
  const {balance, income, expenses} = props

  return (
    <div className="money-details-container">
      <div className="balance-amount-details-section">
        <div className="amount-details-section">
          <img
            src="https://assets.ccbp.in/frontend/react-js/money-manager/balance-image.png"
            alt="balance"
            className="amount-details-image"
          />
          <div>
            <p className="amount-detail-name">Your Balance</p>
            <p data-testid="balanceAmount" className="amount">
              Rs {balance}
            </p>
          </div>
        </div>
      </div>
      <div className="income-amount-details-section">
        <div className="amount-details-section">
          <img
            src="https://assets.ccbp.in/frontend/react-js/money-manager/income-image.png"
            alt="income"
            className="amount-details-image"
          />
          <div>
            <p className="amount-detail-name">Your Income</p>
            <p data-testid="incomeAmount" className="amount">
              Rs {income}
            </p>
          </div>
        </div>
      </div>
      <div className="expenses-amount-details-section">
        <div className="amount-details-section">
          <img
            src="https://assets.ccbp.in/frontend/react-js/money-manager/expenses-image.png"
            alt="expenses"
            className="amount-details-image"
          />
          <div>
            <p className="amount-detail-name">Your Expenses</p>
            <p data-testid="expensesAmount" className="amount">
              Rs {expenses}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MoneyDetails

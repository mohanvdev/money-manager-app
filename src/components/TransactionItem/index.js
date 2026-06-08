import './index.css'

const TransactionItem = props => {
  const {transactionDetails, updateTransactionsList} = props
  const {transactionId, transactionTitle, transactionAmount, transactionType} =
    transactionDetails

  const displayTransactionType =
    transactionType.toLowerCase() === 'income' ? 'Income' : 'Expenses'

  const onDeleteTransaction = () => {
    updateTransactionsList(transactionId)
  }

  return (
    <li className="each-transaction-item">
      <p className="each-transaction-rows">{transactionTitle}</p>
      <p className="each-transaction-rows">Rs {transactionAmount}</p>
      <p className="each-transaction-rows">{displayTransactionType}</p>
      <button
        type="button"
        data-testid="delete"
        className="delete-button"
        onClick={onDeleteTransaction}
      >
        <img
          src="https://assets.ccbp.in/frontend/react-js/money-manager/delete.png"
          alt="delete"
          className="delete-image"
        />
      </button>
    </li>
  )
}

export default TransactionItem

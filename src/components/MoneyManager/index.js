import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import MoneyDetails from '../MoneyDetails'
import TransactionItem from '../TransactionItem'
import './index.css'

const transactionTypeOptions = [
  {
    optionId: 'INCOME',
    displayText: 'Income',
  },
  {
    optionId: 'EXPENSES',
    displayText: 'Expenses',
  },
]

class MoneyManager extends Component {
  state = {
    transactionsList: [],
    transactionTitle: '',
    transactionAmount: '',
    transactionType: transactionTypeOptions[0].optionId,
    balance: 0,
    income: 0,
    expenses: 0,
  }

  updateTransactionsList = transactionId => {
    this.setState(prevState => {
      const deletedTransaction = prevState.transactionsList.find(
        eachTransaction => transactionId === eachTransaction.transactionId,
      )

      let updatedIncome = prevState.income
      let updatedExpenses = prevState.expenses

      if (deletedTransaction.transactionType === 'INCOME') {
        updatedIncome -= deletedTransaction.transactionAmount
      } else {
        updatedExpenses -= deletedTransaction.transactionAmount
      }

      return {
        transactionsList: prevState.transactionsList.filter(
          eachTransaction => transactionId !== eachTransaction.transactionId,
        ),
        income: updatedIncome,
        expenses: updatedExpenses,
        balance: updatedIncome - updatedExpenses,
      }
    })
  }

  onAddTransaction = event => {
    event.preventDefault()
    const {transactionTitle, transactionAmount, transactionType} = this.state
    const amount = Number(transactionAmount)

    const newTransaction = {
      transactionId: uuidv4(),
      transactionTitle,
      transactionAmount: amount,
      transactionType,
    }

    this.setState(prevState => {
      let updatedIncome = prevState.income
      let updatedExpenses = prevState.expenses

      if (transactionType === 'INCOME') {
        updatedIncome += amount
      } else {
        updatedExpenses += amount
      }

      return {
        transactionsList: [...prevState.transactionsList, newTransaction],
        income: updatedIncome,
        expenses: updatedExpenses,
        balance: updatedIncome - updatedExpenses,
        transactionTitle: '',
        transactionAmount: '',
      }
    })
  }

  onChangeInputType = event => {
    this.setState({transactionType: event.target.value})
  }

  onChangeInputAmount = event => {
    this.setState({transactionAmount: Number(event.target.value)})
  }

  onChangeInputTitle = event => {
    this.setState({transactionTitle: event.target.value})
  }

  render() {
    const {
      transactionsList,
      transactionTitle,
      transactionAmount,
      balance,
      income,
      expenses,
    } = this.state
    return (
      <div className="money-manager-container">
        <div className="money-manager-bg-container">
          <h1 className="heading">Hi, Richard</h1>
          <p className="info">
            Welcome back to your
            <span className="span-money"> Money Manager</span>
          </p>
        </div>
        <MoneyDetails balance={balance} income={income} expenses={expenses} />

        <div className="transaction-container">
          <form
            className="add-transaction-container"
            onSubmit={this.onAddTransaction}
          >
            <h1 className="transaction-heading">Add Transaction</h1>
            <label htmlFor="title" className="label-styles">
              TITLE
            </label>
            <input
              value={transactionTitle}
              type="text"
              id="title"
              placeholder="TITLE"
              className="input-styles"
              onChange={this.onChangeInputTitle}
            />
            <label htmlFor="amount" className="label-styles">
              AMOUNT
            </label>
            <input
              value={transactionAmount}
              type="text"
              id="amount"
              placeholder="AMOUNT"
              className="input-styles"
              onChange={this.onChangeInputAmount}
            />
            <label htmlFor="type" className="label-styles">
              TYPE
            </label>
            <select
              id="type"
              className="input-styles"
              onChange={this.onChangeInputType}
            >
              {transactionTypeOptions.map(eachTransactionType => (
                <option
                  key={eachTransactionType.optionId}
                  value={eachTransactionType.optionId}
                >
                  {eachTransactionType.displayText}
                </option>
              ))}
            </select>

            <button type="submit" className="add-button">
              Add
            </button>
          </form>
          <div className="transaction-history-container">
            <h1 className="history-heading">History</h1>
            <div className="history-container">
              <div className="each-transaction-titles">
                <p className="history-table-header">Title</p>
                <p className="history-table-header">Amount</p>
                <p className="history-table-header">Type</p>
              </div>
              <ul>
                {transactionsList.map(eachTransaction => (
                  <TransactionItem
                    key={eachTransaction.transactionId}
                    transactionDetails={eachTransaction}
                    updateTransactionsList={this.updateTransactionsList}
                  />
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default MoneyManager

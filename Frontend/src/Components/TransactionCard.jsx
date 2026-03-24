import '../assets/styles/transaction.css'

/**
 * @typedef {object} Transactions
 * @property {string} For
 * @property {number} Amount
 * @property {string} date
 * @property {string} at 
 */

/**@type {Transactions[]} */
const my_transactions = [
    {For: 'food', Amount: 2000, date: '2024-04-07'},
    {For: 'food', Amount: 2000, date: '2024-04-07'},
    {For: 'food', Amount: 2000, date: '2024-04-07'},
    {For: 'food', Amount: 2000, date: '2024-04-07'},
    {For: 'food', Amount: 2000, date: '2024-04-07'},
    {For: 'food', Amount: 2000, date: '2024-04-07'},
    {For: 'food', Amount: 2000, date: '2024-04-07'},
    {For: 'food', Amount: 2000, date: '2024-04-07'},
    {For: 'food', Amount: 2000, date: '2024-04-07'},
    {For: 'food', Amount: 2000, date: '2024-04-07'},
    {For: 'food', Amount: 2000, date: '2024-04-07'},
    {For: 'food', Amount: 2000, date: '2024-04-07'},
    {For: 'food', Amount: 2000, date: '2024-04-07'},
    {For: 'food', Amount: 2000, date: '2024-04-07'},
    {For: 'food', Amount: 2000, date: '2024-04-07'},
    {For: 'food', Amount: 2000, date: '2024-04-07'},
    {For: 'food', Amount: 2000, date: '2024-04-07'},
]

const TransactionCard = () => {
  return (
    <div id="transactions">
        <h5>Transactions</h5>
        <div id="actual">
            {my_transactions.map(t=>
                <div id="transaction">
                    <p>{t.For}</p>
                    <p>Amount: {t.Amount.toLocaleString()}</p>
                    <p>{new Date(t.date).toLocaleDateString()}</p>
                </div>
            )}
        </div>
    </div>
  )
}

export default TransactionCard
class BankAccount {
  constructor(accountNumber, accountHolder, balance = 0) {
    this.accountNumber = accountNumber;
    this.accountHolder = accountHolder;
    this.balance = balance;
    this.transactionHistory = [];
  }

  deposit(amount) {
    this.balance += amount;
    this.transactionHistory.push({ type: 'deposit', amount });
    return this.balance;
  }

  withdraw(amount) {
    if (amount > this.balance) {
      throw new Error('Insufficient funds');
    }
    this.balance -= amount;
    this.transactionHistory.push({ type: 'withdrawal', amount });
    return this.balance;
  }

  getBalance() {
    return this.balance;
  }

  getTransactionHistory() {
    return this.transactionHistory;
  }

  transfer(amount, recipientAccount) {
    if (amount > this.balance) {
      throw new Error('Insufficient funds');
    }
    this.withdraw(amount);
    recipientAccount.deposit(amount);
    return `Transferred ${amount} to account ${recipientAccount.accountNumber}`;
  }

  calculateInterest(interestRate) {
    const interest = this.balance * interestRate / 100;
    this.deposit(interest);
    return `Interest of ${interest} applied`;
  }

  freezeAccount() {
    this.frozen = true;
    return `Account ${this.accountNumber} frozen`;
  }

  unfreezeAccount() {
    this.frozen = false;
    return `Account ${this.accountNumber} unfrozen`;
  }

  checkAccountStatus() {
    return this.frozen ? 'Account is frozen' : 'Account is active';
  }
}

let account;
let recipientAccount;

document.getElementById('create-account-btn').addEventListener('click', (e) => {
  e.preventDefault();
  const accountNumber = document.getElementById('account-number').value;
  const accountHolder = document.getElementById('account-holder').value;
  const initialBalance = parseFloat(document.getElementById('initial-balance').value);
  account = new BankAccount(accountNumber, accountHolder, initialBalance);
  document.getElementById('account-form').style.display = 'none';
  document.getElementById('transaction-form').style.display = 'block';
});

document.getElementById('transaction-type').addEventListener('change', (e) => {
  const transactionType = e.target.value;
  if (transactionType === 'transfer') {
    document.getElementById('recipient-account').style.display = 'block';
    document.querySelector('label[for="recipient-account"]').style.display = 'block';
  } else {
    document.getElementById('recipient-account').style.display = 'none';
    document.querySelector('label[for="recipient-account"]').style.display = 'none';
  }
});

document.getElementById('perform-transaction-btn').addEventListener('click', (e) => {
  e.preventDefault();
  const transactionType = document.getElementById('transaction-type').value;
  const amount = parseFloat(document.getElementById('transaction-amount').value);
  let result;
  if (transactionType === 'deposit') {
    result = account.deposit(amount);
  } else if (transactionType === 'withdrawal') {
    try {
      result = account.withdraw(amount);
    } catch (error) {
      result = error.message;
    }
  } else if (transactionType === 'transfer') {
    const recipientAccountNumber = document.getElementById('recipient-account').value;
    recipientAccount = new BankAccount(recipientAccountNumber, 'Recipient', 0);
    try {
      result = account.transfer(amount, recipientAccount);
    } catch (error) {
      result = error.message;
    }
  }
  document.getElementById('result').innerText = `Result: ${result}`;
});


document.getElementById('check-balance-btn').addEventListener('click', (e) => {
  e.preventDefault();
  const balance = account.getBalance();
  document.getElementById('result').innerText = `Current Balance: ${balance}`;
});
document.getElementById('view-transaction-history-btn').addEventListener('click', (e) => {
  e.preventDefault();
  const history = account.getTransactionHistory();
  let historyText = 'Transaction History:\n';
  history.forEach((transaction, index) => {
    historyText += `${index + 1}. ${transaction.type} of ${transaction.amount}\n`;
  });
  document.getElementById('result').innerText = historyText;
});
document.getElementById('calculate-interest-btn').addEventListener('click', (e) => {
  e.preventDefault();
  const interestRate = parseFloat(prompt('Enter interest rate (%):'));
  const result = account.calculateInterest(interestRate);
  document.getElementById('result').innerText = result;
});
document.getElementById('freeze-account-btn').addEventListener('click', (e) => {
  e.preventDefault();
  const result = account.freezeAccount();
  document.getElementById('result').innerText = result;
} );
document.getElementById('unfreeze-account-btn').addEventListener('click', (e) => {
  e.preventDefault();
  const result = account.unfreezeAccount();
  document.getElementById('result').innerText = result;
});document.getElementById('check-account-status-btn').addEventListener('click', (e) => {
  e.preventDefault();
  const status = account.checkAccountStatus();
  document.getElementById('result').innerText = status;
});
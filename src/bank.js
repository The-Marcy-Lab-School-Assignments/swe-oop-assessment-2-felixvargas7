class BankAccount {
  #balance = 0;

  static #totalNumberOfAccounts = 0;

  constructor(accountNumber, ownerName) {
    this.accountNumber = accountNumber;
    this.ownerName = ownerName;
    BankAccount.#totalNumberOfAccounts++;
  }

  deposit(amount) {
    // this.balance += amount;
    this.#balance += amount;
    // console.log(`Deposited $${amount}. New balance: $${this.balance}`);
    console.log(`Deposited $${amount}. New balance: $${this.#balance}`);
    // return this.balance;
    return this.#balance;
  }

  withdraw(amount) {
    // if (amount > this.balance) {
    if (amount > this.#balance) {
      console.log(`Withdrawal failed. Insufficient funds.`);
    } else {
      // this.balance -= amount;
      this.#balance -= amount;
      // console.log(`Withdrew $${amount}. New balance: $${this.balance}`);
      console.log(`Withdrew $${amount}. New balance: $${this.#balance}`);
    }
    // return this.balance;
    return this.#balance;
  }

  getBalance() {
    // return #balance; Not using `this` to refer to private property
    return this.#balance;
  }

  static getTotalNumberOfAccounts() {
    // return BankAccount.#totalNumberOfAccounts;
    return BankAccount.#totalNumberOfAccounts;
  }
}

class Bank {
  accounts = [];

  constructor(name) {
    this.name = name;
  }

  addAccount(account) {
    // accounts.push(account);
    this.accounts.push(account);
  }

  getTotalBalance() {
    let total = 0;
    this.accounts.forEach((account) => {
      // total += account.balance;
      total += account.getBalance();
    });
    return total;
  }

  findAccount(accountNumber) {
    const accountFind = this.accounts.find((account) => (account.accountNumber === accountNumber));
    return accountFind;
  }
}

// TEST YOUR CODE HERE

// DO NOT REMOVE
module.exports = { BankAccount, Bank };

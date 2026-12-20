const Transaction = {
    DEPOSIT: 'deposit',
    WITHDRAW: 'withdraw',
};

const account = {
    balance: 0,
    transactions: [],
    createTransaction(amount, type) {
        const transaction = {
            id: this.transactions.length + 1,
            type,
            amount,
        };
        return transaction;
    },

    deposit(amount) {
        this.balance += amount;
        const transaction = this.createTransaction(amount, Transaction.DEPOSIT);
        this.transactions.push(transaction);
    },

    withdraw(amount) {
        if (amount > this.balance) {
            console.log("Недостатньо коштів на рахунку");
            return;
        }
        this.balance -= amount;
        const transaction = this.createTransaction(amount, Transaction.WITHDRAW);
        this.transactions.push(transaction);
    },

    getBalance() {
        return this.balance;
    },

    getTransactionDetails(id) {
        for (const transaction of this.transactions) {
            const { id: transactionId } = transaction;
            if (transactionId === id) {
                return transaction;
            }
        }
    },

    getTransactionTotal(type) {
        let total = 0;
        for (const transaction of this.transactions) {
            const { type: transactionType, amount } = transaction;
            if (transactionType === type) {
                total += amount;
            }
        }
        return total;
    },
};

// account.deposit(10000);
// account.deposit(670);
// account.withdraw(6600);
// account.withdraw(4500);
// console.log(account.getBalance());
// console.log(account.getTransactionDetails(1));
// console.log(account.getTransactionTotal(Transaction.DEPOSIT));
// console.log(account.getTransactionTotal(Transaction.WITHDRAW));
// console.log(account.transactions);
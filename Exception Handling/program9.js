function withdraw(balance, amount) {
    if (amount > balance) {
        throw new Error("Insufficient Balance");
    }
    return balance - amount;
}
try {
    let balance = 5000;
    balance = withdraw(balance, 7000);

    console.log("Remaining Balance:", balance);
}
catch (e) {
    console.log("Transaction Failed");
    console.log(e.message);
}
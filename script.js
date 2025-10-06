const myinput = document.getElementById("myinput")
const Account = document.getElementById("Account balance")
const Cash = document.getElementById("Cash balance")
const text = document.getElementById("textarea")

const Operation = document.getElementById("Deposit")
const Deposit = document.getElementById("Deposit")
const Withdraw = document.getElementById("Withdraw")
const Amount = document.getElementById("Amount")

function add() {
    myinput.value = Number(myinput.value) + 1
    
}

function change() {
    text.value = "current account balance: "+(Account.value)+" ,current cash balance: "+(Cash.value)
}

function operation() {
    Account.value -= Deposit.value
    Cash.value += Deposit.value
    text.value = "current account balance: "+(Account.value)+" ,current cash balance: "+(Cash.value)

}

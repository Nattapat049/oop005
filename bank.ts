class BankAccount {
    public accountNo : string = "";
    public balance : number =0;

    public deposit(d: number){
        this.balance+=d;
    }

    public showBal(){
        return this.balance;
    }
}

const account1 = new BankAccount();
account1.accountNo = "12345678";
account1.deposit(500);
console.log(account1.accountNo);
console.log(account1.showBal);
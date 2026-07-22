class book{
    public readonly isbn: string;
    public title: string;
    private isBorrowwed: boolean;
    constructor(i:string ,t:string,b:boolean){
        this.isbn = i;
        this.title = t;
        this.isBorrowwed = b;
    }
    public borrowBook(){
        if(!this.isBorrowwed){
        this.isBorrowwed = true;
        console.log(`คุณยืมหนังสือ ${this.title} เรียบร้อยแล้ว`);
        }else{
            console.log(`หนังสือ ${this.title} ถูกยืมไปแล้ว ไม่อยู่ในห้องสมุด`);
        }
    }
    public returnBook(){
        this.isBorrowwed=false;
        console.log(`คุณคืนหนังสือ ${this.title} เรียบร้อยแล้ว`);
    }
}
const book1 = new book("5555","oop",false);
book1.borrowBook();
book1.borrowBook();
book1.returnBook();
class userAccount {
    public username : string;
    private password : string;
    constructor(n:string,p:string){
        this.username=n;
        this.password=p;
    }
    public changepassword(oldpassword:string, newpassword:string){
        if(this.password===oldpassword){
            this.password = newpassword;
            console.log("เปลี่ยนรหัสผ่านเรียบร้อยแล้ว");
        }else{
            console.error("คุณใส่รหัสผ่านไม่ถูกต้อง ไม่สามารถเปลี่ยนรหัสผ่านได้");
        }
    }
}
const user1= new userAccount("Nattapat","170150");
user1.changepassword("17010","1701500");
user1.changepassword("170150","1701500");
class FitnessProflie{
    private _weight : number = 0;
    private _height : number = 0;
    set weight(value:number){
        this._weight = value;
    }
    set heght(value:number){
        this._height = value;
    }
    get bmi():number{
        return (this._weight/(this._height*this._height));
    }
}
const member1= new FitnessProflie();
member1.heght = 1.60;
member1.weight = 60.5;
console.log("bmi; ",member1.bmi);
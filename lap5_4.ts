class Thermostat{
    private _temperature : number = 25 ;
    get temperature ():number{
        return this._temperature;
    }
    set temperature(value:number){
        if(value>15 && value<30){
            this._temperature = value;
            console.log("ปรับอุณภมิเปน,value);
        }else{
            console.log("Temperature out of range (15-30°C");
        }
    }
}
const Thermostat1 = new Thermostat();
Thermostat1.temperature = 30;
console.log(Thermostat1.temperature);
Thermostat1.temperature = 5 ;
console.log(Thermostat)
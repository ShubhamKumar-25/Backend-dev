const company = "Microsoft";
function employee(){
    let name = "Rohan Gupta";

    function intro(){
        console.log(company);
        console.log(name);
    }
    return intro();
}
employee();


// Closure
function outer(){
    let money = 1000;
    return function inner(){
        console.log(money);
    }
}
const myPocket = outer();
myPocket();
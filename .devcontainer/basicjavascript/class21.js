//scope let var const and {} curly brases ko hi scope bolte h 

// let a = 10 
// const b = 20
// var c = 309

let a = 300
if (true) {
    let a = 10 
    const b = 20
    var c = 30 
    console.log("INNER:",a);
}

console.log(a);
//console.log(b);
//console.log(c); // isme aa jayega output 30 kyuki var aese hi krta h 

// yha error aayega kyuki humne scope ke andar define kre h isliye inka  output nahi aayega
//if ke andar jo h vo h block scope or iske bahar jo bhi lk rha h vo h global scope ,globlscope me jo a ki value 300 hundred h wahi aati h 


//=============class 22===


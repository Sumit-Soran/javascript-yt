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

function one(){
    const username = "Sumit"

    // nested scope =>function ke andar function

    function two (){
        const website = "Youtube"
       console.log(username)
    }
   // console.log(website)  ye nahi ho sakta kyuki one wala bada h chota kr sakta h bade ko call par bada nahi kar sakta 

    two ()
}

 one()

 //ye hota h function jese jese chota bacha mang sakta h chiz bade se par bada mangega to use khud sharam aayegi 



 //===========================******************======================

 if(true){
    const usern = "JAAT"
if(usern ==="JAAT") {
const user = "Youtube"
   console.log(usern + user)
}
console.log(usern)
}

//console.log(user)


//==========**************intresting+++++++++++++


function addone(num){
 return num+1   
}

console.log(addone(5)) //function ko call krane ke liye 

//ya aese bhi kr sakte h 

const addTwo = function(num){
    return num +2
}

console.log(addTwo(5))
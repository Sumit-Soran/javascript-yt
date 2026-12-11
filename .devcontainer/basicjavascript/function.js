// // // console.log("S")
// // // console.log("U")
// // // console.log("M")
// // // console.log("I")
// // // console.log("T")

// // //ye sab print krane se badya h inko function me rakh de jese

// // function Func_Name() {
// //     console.log("S")
// // console.log("U")
// // console.log("M")
// // console.log("I")
// // console.log("T")

// // }

// //Func_Name()  //for execution

// function addTwoNumbers(num1,num2){
//     console.log(num1 + num2);
// }

// addTwoNumbers(3, 4)
// addTwoNumbers(3, "4") //isne string mana isliye 34 aaya h 


// function addnumbers (number1,number2 ){
//     return number1 + number2

// }
// //console.log(addnumbers(3,3));
// //or 
// const result = addnumbers(3,5)
// console.log(result);


// function loginUSerMessage (userName){
//     return `${userName} just loged In`
// }

// console.log(loginUSerMessage("Hi"))
// console.log(loginUSerMessage())   //undeifned aayega ab jab kuch nahi daalenge () ke andar to undefiend ayega 


function loginUSerMessage (userName){
    if (userName === undefined)
        console.log("Please enter User NAme");

 return `${userName} just loged In`
}

console.log(loginUSerMessage("hsfss"))
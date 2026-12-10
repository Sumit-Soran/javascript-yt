// array ke andarsquare brackets hote h kuch bhi aa sakte h inme elements strings
// (parenthesis), [brackets] , {braces}

//const myArray = [0, 1, 2, 3, 4]
// console.log(myArray[0]) //aaray ki indexing start hoti h zero se yani jo first pr h vo zerso se


// const myHeroes = ["shakti" , "HAnuman", "Mahahkal"]
// console.log(myHeroes[2])//anwer HAnuman 

// //Array Method

// myArray.push(6)
// console.log(myArray); //ye 6 tak value aa jayengi

// myArray.pop()
// console.log(myArray)  //jo bhi last value thi array m vo rmove ho jati h 


// myArray.unshift(9)
// console.log(myArray) //isme 9 shift ho jayega starting me array me

// myArray.shift() //isme ek value aage shift ho jati h 

// console.log(myArray.include(9)) //isme 9 hai ya nahi answer false aayega boolean type

// const newArray = myArray.join() //new arrya ko my array se join kr diya or ab newarray string me ho jayega

// console.log(myArray)   //ye array h yani bracket me aaya h
// console.log(newArray)  //ye string me h 

==========***********++++++++++++++==============************

 //slice splice
const myArray = [0, 1, 2, 3, 4]
console.log("A",myArray);

const mynar1 = myArray.slice(1,3);

console.log(mynar1) //ye index 1 me 1 tha or 2 me 2 tha to answer 1,2 aayenge 3 wala count nhi krta h humne 1 se 3 tak diye the par ye start krta h jaha se humne diye end last wale pr nhi krta h isliye answer 1 2 aaya 

const myary2 = myArray.splice(1,3)
console.log("B" , myarray);
console.log(myary2);  //(Index 1 se shuru karke 3 items bahar nikal liye).  • Ab sirf `` bacha (jo items nikale, wo original se hamesha ke liye delete ho gaye).




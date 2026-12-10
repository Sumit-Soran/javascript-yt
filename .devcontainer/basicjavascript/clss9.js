/* primitive data types and non primitive data types (refrence datatypes)

primitive => 7 types 
string number boolean null undefined symbol BigInt

non primitive data types or refrence data types

arrays,object,functions

javascript me undefined value ke liye example below

let userEmail;
let UserEmail = undefined;  in dono se kese bhi kr saklte h 

symbol ko define krne ke liye 
const id = symbol('123')
const AnotherId = symbol('123');

BigInt ke liye last me small n laga dete h 

const number = 132432w2432432n

==================******NON PRIMITIVE DATA TYPES++++++++

Arrays  

square bracket me likhte h & cury brackets me object hote h 
const heros = ["sumit", "jaat", "SHEORAN"]
let myobject  {name : "SUMIT",
age: 27,

}

functions=> function (){} ye syntax h 

const MyFunction = function() 
{ console.log("hello world");
}

typeof null ko object
undefined ko undefined
boolean ko same 
number ko same 
string ko same    */

//+++++++++++++++/////////++++++++//////////

// stack me (primitive use hota h ), Heap me (Non Primitive use hota h )

let myYoutubeNAme = "SUMIT_SORAN"
let anotherYoutubeName = myYoutubeNAme // isme answer aayega SUMIT SORAN
console.localStorage(anotherYoutubeName)

// agar isme ab anotherYoutubeName ko alag value de de to new value aayegi 

anotherYoutubeName = "chai or code"
console.log(anotherYoutubeName) // ab value aayegi chai or code ki 


let userone = {
    email; sumit@gmail.com
    upi: user@pay.bl
}

let userTwo = userone // userone ki value same h usertwo ki bhi 

userTwo.email = "Hiralal@gmail.com" //ab user1 & user2 ki value hiralal aayegi kyuki heap me refrence se value aati h 

user.log(userone)
user.log(userTwo)

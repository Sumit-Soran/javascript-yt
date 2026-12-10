//agar concate krna h ya add krna h 

const name = "sumit"
const repoCount = 50

console.log(name + repoCount)  //answer sumit50
// isme agar koi or value add krni h to isme + ke aage likh do 

console.log(name + repoCount + "JAAT")

// or ${} isko variable bolte h 

console.log(`hello my name is ${} and my repocount is ${repoCount}`);  //isme ek sath kikh sakte h or variable bhi de sakte h 







const gameName = new String('hitechC') //string ko describe kr diya 

console.log(gameName[0])  // iska answer h ==> 0h 1i 2t... Hiteshc 0123..
console.log(gameName.__proto__)  // iska answer h prototype {}
console.log(gameName.length)  // ye length btata h 
console.log(gameName.toUpperCase());  
console.log(gameName.charAt(2));  //kis index pr konsa character h 2 position pr konsa h 
console.log(gameName.indexOf('t'));  //kis index pr konsa character h t ki  position pr konsa h 


 const newstring = gameName.substring(0,4) //isme negative nahi aati 
 console.log(newstring) // o se 4 tak aaye hite

 const anotherString = gameName(-8,4)  // isme hum neg value bhi de sakte h - matlab piche se 4tak  negative
 // • Negative Index (Peeche se): h(-7), i(-6), t(-5), e(-4), s(-3), h(-2), c(-1)
//Jab aap slice(-8, 4) likhte hain:
// 1. Start (-8): Kyunki string ki length sirf 7 hai, isliye -8 ko JavaScript 0 (bilkul shuruat) maan leta hai.


trim or replace method
 
const trimone = " jfdvbbvv      " // ye extra character or extra spaces hata deta h 
console.log(trimone)
console.log(trimone.trim())

url = "https://sumit.com/sumit%20chaudhary"
 console.log(url.replace("%20",'_'))// %20 ko underscore se replace krna
 
  //url ke andar ye h ya nahi iske liye include

 console.log(url.includes('sumit'))
 







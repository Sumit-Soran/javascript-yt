//control flow 
if(2 == "2"){
    console.log("executed" )
}

//ye execute ho jayega kyuki ye sirf ye dekh rha h 2 ke barar  hai ye data type check nahi kr rha h isme ek number h ek string h 

// ab datatype bhi check krna h to  3 times equal 

if (2 === "2"){
    console.log("not ececuted")
}                       //ye execute nahi hoga kyuki datatype same nahi h ye data type bhi dekhta h 

// !== to ye not equal h isko check krta h 

if (2 !== "3"){
    console.log("not equal")
}  //iska matlab hai nahi h equal ye sahi h bilkul 


// agar temp 50 se kam hai to likh kr de nahi hai to kuch nahi dega 

const temp = 61
if (temp < 50) {
    console.log("temp is less than 50")
}   //ye kuch nahi dega agar iske niche hum kuch bhi consolelog me likhenge vo print lr dega kyuki vo is scope se bahar h condition sirf is scope me hi chaltu h 

console.log("SUMIT");


//===================================

const score = 100
if (score == 90){
    console.log("score is less than hunder")
} else{
    console.log("score is equal to 100")
}


//isme hua h agar score 90 ke barabad hai to less than aaye nahi to score is equal wala aaye 

const point = 200
if (point > 100) {
    const power = "fly"
    console.log(`user power: ${power}`)
}
 //console.log(`user power: ${power}`) // ISE BAHAR likhne se nahi chlega kyuki ye upar scope me hai 
//agar var lagayenge to isme execute ho jata h isliye use nahi krte  var power = "fly"   isliye const use krte h 

//agar scope me na likhne chahe to aese likh sakte h 

const balance = 1000
if (balance > 500) console.log("true"),console.log("test2");  //bina scope ke bhi likh sakte h 
//upar jo kara h isme nahi krte h industrty me 


//==========================nesting if ke andar if 
const balanc = 1000 
if (balanc< 500) {
console.log("less than 500")
} else if(balanc < 700) {
console.log("less than 700")

}else if (balanc < 800) {
    console.log("less than 800")
} else {
    console.log("GREATER than 800")
}



//=======================================\\\

//&& lagane se ye check krta h sabko true hona chaiye nahi to run nhi hoti h 

const userloggedIn = true
const debitCard = true
const loggedInfromGoogle = false

if (userloggedIn && debitCard && loggedInfromGoogle) {
    console.log("allow to buy")
}

if (loggedInfromGoogle || userloggedIn){
    console.log("allow to user log in ")
}  // pipe || se ek condition true honi chaiye bas chahe ek fail ho 



//falsy value --> false, 0, -0, BigInt, 0n, "" , null, undefined, Nan

//truthy value ==> "o", 'false' ,string single ya doublecot me kese bhi ," ", [],{},function(){}


//object agar empty hai to kese detect krte h 

const emptyObj = {}

if (Object.keys(emptyObj).length === 0 ) {
    console.log("object empty h .lenght se check krte h ")
}

//or array check krna ho to kiempty hai ya nahi 

 const useremail = []
if(useremail.length === 0 ) {
    console.log("Array is empty")
}
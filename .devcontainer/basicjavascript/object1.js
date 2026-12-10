// single ton litreal ki tarah declare krte h to singleton nahi nbnata ,objects constructor se banta h 


//object literals

//const Jsuser = {}  //ye ban gya objects

***symbol ko object key me add kese krte h **

const mySymbol = symbol("key1")

const Jsuser = {
    name: "SUMIT", 
    "Full Name" : "Sumit Chaudhary"
    [mySymbol] : "myKey1" ,  //yha define krteh symbol ko hamesha [] squarebracket me likhte h agar na likhte to string ki tarah leta 
    age: 18,
    location: "Jaipur",
    email: "sumit@google.com",
    isLoggedIn : false,
    lastLoginDays : ["Mondays","Saturday"]
}                                                //iske andar sab kuch string ki tarah hi lete h 

console.log(Jsuser.email)
console.log(Jsuser["email"])
console.log(Jsuser["Full Name"])
console.log(Jsuser["mySymbol"])


//ab email ko overwrite krne ke iye 
Jsuser.email = "Amit@chatgpt.com"  //ab overwrite ho gya h ab email yhi aayega amit wala 
console.log(Jsuser)

//agarf reeze krna ho ki kuch change na ho 

// Object.freeze(juser)  //ab kuch change nahi o sakta h 
Jsuser.email = "Aryan@host.com"
console.log(Jsuser);


//jsuser ke sath greeting add krni h 

Jsuser.greeting = function(){
    console.log("Hello JS USERS")

}
Jsuser.greetingtwo = function(){
    console.log(`Hello JS USERS`,${this.email}) //ye object ko refrence krta h this. ke aage likne se 

}

console.log(Jsuser.greeting)
console.log(Jsuser.greetingtwo);

// ye hamara object literals tha 






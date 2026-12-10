const myDate = new Date()
console.log(myDate);
console.log(myDate.toString()); //describe krta h 
console.log(myDate.toDateString()); //describe krta h 
console.log(myDate.toLocaleDateString()); //describe krta h 

console.log(typeof myDate)  //date ek object h js me 

//koi specific date declare ke liye

const myCreateDate = new Date(2023,0,23)  //month 0 se start hoyte h js ke andarye january h 
console.log(myCreateDate); //ye format nahi aa rha h samjh to todatestring laga lo
console.log(myCreateDate.toDateString());





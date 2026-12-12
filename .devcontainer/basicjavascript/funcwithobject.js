// function calculateCArtPrice(num1){
// return num1
// }
// console.log(calculateCArtPrice(24)); //isme abhi to 24 parameter diya h jyada de to 1 se jyada 
// console.log(calculateCArtPrice(200,400,600)) //isme ek value aaye 200 

//iske liye .. laga do to sabhi values aa jayengi

// function calculateCArtPrice(...num1){
// return num1
// }

//console.log(calculateCArtPrice(200,400,600)) // inko rest operator bolte h ab kitne bhi de sakte h ye array me deta h 

function calculateCArtPrice(val1,val2, ...num1){
return num1
}

console.log(calculateCArtPrice(200,400,600,80,899,656,5)) //first two va;ue va;ue me chali gyih or baaki sab array me 

//object ko function me define kese krte h ye niche 
//ye object h 
    const user = {
    username: "SUMIT",
    age:"25"
}

//ab function me define krenge 

function handleObject(anyobject){
    console.log(`Username is ${anyobject.username} and age is ${anyobject.age}`)
}

handleObject(user)  //isse function ko call krte h 
// ya direct object bhi pass kr sakte h 

handleObject({
    username: "sam",
    age:112
})


//====================================

//aaray ko pass krke dekhte h function me

const myNewArray = [200,400,100,300]

function returnSecondValue (getarray){
return getarray[1]
}

console.log(returnSecondValue(myNewArray));

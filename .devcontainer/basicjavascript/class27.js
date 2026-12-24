//for loop

for (let index = 0; index < 9; index++) {
    const element = index;
    console.log(element)
    
}
// loop chalta h jab tak 10 se kam rhega tab tk plus one add hota h or jab 5 ke barabar hoga tab ye print hoga
for (let index = 0; index < 10; index++) {
    const element = index
    if (element ===5) {
        console.log("5 is best number")
    }
    console.log(element)
    
}

//for loop ke andar for loop 

for (let index = 0; index <= 5; index++) {
    console.log(`outer loop value: ${index}`)
   for (let j = 0; j <= 5; j++) {
    console.log(`inner loop value: ${j} & outer loop value ${j}`);
    

   }
    
}




//ARRAY KO declare krte h ab forloop me

let myarray = ["flash", "batman", "superman"]

for (let index = 0; index < myarray.length; index++) {
    const element = myarray[index];
   console.log(element)
}   //isme agar index++ na likhe or only index likh de to vo loop me fas jata h 



//break and continue 

//jab 5 aa jaye to loop ko break kr do 

for (let index = 0; index <= 20; index++) {
    if (index === 5) {
        console.log(`5 is detected`)
        break
        
    }
    const element = index;
    console.log(element);
    
}

//continue  wale me ek baar chd deta h 
for (let index = 0; index <= 20; index++) {
    if (index === 5) {
        console.log(`5 is detected`)
        continue

    }
    const element = index;
    console.log(element);
    
}



//while and do while loop 

let index = 0
while (index <=10) {
   
   index= index+2 
   console.log(`value of index is ${index}`);
       
}



let myarry = ["flash","superman","batman"]
let arry = 0
   
while (arry < myarry.length) {
    console.log(`value is ${myarry[arry]}`)
  arry = arry+1
}



//do while loop me kaam phle hota h condition baad me check hoti h 

let score = 10
do {
    console.log(`score is ${score}`);
    score ++
    
} while (score <=10);
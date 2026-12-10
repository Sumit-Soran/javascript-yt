const marvel_Heroes = ["thor","ironman","spiderman"]
const dc_heroes = ["superman" ,"flash", "batman"]

marvel_Heroes.push(dc_heroes) 
console.log(marvel_Heroes) //push krne se array se andar aarya a jayega ["thor","ironman","spiderman" ["superman" ,"flash", "batman"]]

//ab ye third element ban gya pura dc_heroes

console.log(marvel_Heroes[3][1]); //ye third element me se 1 element dega ["superman" ,"flash", "batman"] ye third element h isme first element flash aayega 

marvel_Heroes.concat(dc_heroes)  //ye new array return krke detah or marvel heres wale dga 

const all_heroes = marvel_Heroes.concat(dc_heroes)
console.log(all_heroes); //isme merge kr diya dono arry ko

//ya spread se kr do 

const(all_new_heroes) =[...marvel_Heroes ,...dc_heroes]
console.log(all_new_heroes); // isme ekek element individual ho gye h isko jyada prefer krte h 

const another_aaray = [1, 2 ,3 [ 4 ,5, [6, 7 ]]]  // in sab ko single array me krna h 

const single_array = another_aaray.flat(Infinity) //infinity isliye ki kitni depth h iske andar kitne h 
console.log(single_array);


console.log(Array.isArray("SUMIT"))// sumit arraya h kya iska answer aayega false 

//agar convert krna h to from laga do ye convert kr dega 

console.log(Array.from("SUMIT"))  //ab ye array ke andar convert kr dega 

console.log(Array.from(name; "hitesh"))

let score1 = 100 
let score2 = 200
let score3 = 300

console.log(Array.of(score1,score2,score3)); //ye values dega sabhi ki 








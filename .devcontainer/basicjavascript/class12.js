cosnt score = 400
console.log(score)

const balance = new Number(100) //neew likhne h ye value ab number ban gyi h ,number prototype h value 100 h 

console.log(balance);

console.log(balance.toString().length) //ab number ko string bana diya h or us string ki length ya or bhi naikal sakte h 

console.log(balance.toFixed(2)) //isme jese koi digit h vo point ke baad 2 digit tak aayegi ==> 100.00

const otherNumber = 477.89
console.log(otherNumber.toPrecision(3))  //ye total 3 digit dega h but agar point ke baad .5 se bada h to roindfigure kr deta h iska answer 478

cosnt count = 10000000
console.log(count.tolocalestring('en-IN'))  ///ye jab jyada zero ho to count krne me hellp krti h 

console.log(Math) //ye maths value h 
console.log(Math.abs(4))  //ye absolute va;ue deta h neg ko positive 

console.log(Math.round(4.89797))  //ye round of kr deta h ceil upar wali value deta h or floor wali niche deta h 
console.log(Math.ceil(4.2))
console.log(Math.floor(4.2))

console.log(Math.max(1,2,4,5,7,8,9))
console.log(Math.random())  //random number deta h o or 1 k beech me decimal hi aati h value

console.log(Math.floor(Math.random() * 10) + 1); // isme 1 se 10 ke beech me 0 or 9 ke beech me value aati h usme 1 add krne se o nahi aati h value




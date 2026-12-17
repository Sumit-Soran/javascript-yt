// ********** Arrow Function & 'this' Keyword **********

const user = {
    username: "SUMIT",
    price: "999",
    welcomeName: function() {
        console.log(`${this.username} welcome to this website`); // 'this' current user ke liye lagate hain
        console.log(this); // isse current context aata hai
    }
};

user.welcomeName();
user.username = "sam";
user.welcomeName();

// Agar upar wale ko call na karein aur niche wale ko call karenge 'this' ke saath toh Node.js mein empty {} aata hai
console.log(this);

// 1. Regular Function
function chai() {
    const username = "SUMIT";
    console.log(this.username); // undefined aayega kyunki 'this' function ke andar kaam nahi karta
}
chai();

// ================= 'this' function mein use nahi hota, object mein ho jata hai =================
// Arrow lagane se arrow function ban jayega (yahan 'function' keyword nahi likhte, 'const' likhte hain)

// 2. Arrow Function
const chaiArrow = () => {
    const username = "SUMIT";
    console.log(this); // {} aayega
};
chaiArrow();

// 3. Arrow Function Syntax: () => {}
const addone = (num1, num2) => {
    return num1 + num2;
};

console.log(addone(3, 8)); // Output: 11 

//ya aese bhi likh sakte h arrow function se 

const addTwo = (num1,num2) => (num1 + num2  ) 
console.log(addTwo(3,9))

//isme return nahilikhnapada  


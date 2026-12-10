//const tinderUSer = new Object()  // ye object define kr diya h ye singleeton pbject h
// const tinderUSer ={} // ye nongsibleton object h bas ye fark h hai dono hi object ab isme value add krte h 

// tinderUSer.id = "123abc",
// tinderUSer.mail =  "chatgpt.com",
// tinderUSer.name = "Sammy",
// tinderUSer.IsloggedIn = "False",

//console.log(tinderUSer);

//ab kisi or ke liye bnateh 

// niche object ke andar object aa rhe h nesting 
//object ke andar keys r value hoti h eamil key hai or iske andar mailid values h 
const regularUser = {
    email : "some@gmail.com",
    fullName :{
        userFullNAme :{
            FirstName: "Sumit",
            LastName : "Chaudhary"

        } 
    }

}

// console.log(regularUser.fullName);
// console.log(regularUser.fullName.userFullNAme);
// console.log(regularUser.fullName.userFullNAme.FirstName);


const obj1 = {1: "a", 2: "B"}
const obj2 = {3: "a", 4: "B"}  //dono object ko combine

//const obj3 = Object.assign(obj1,obj2) // ya ye bhi likh sakte h , const obj3 = Object.assign({},obj1,obj2)
//const obj3 = Object.assign({},obj1,obj2) //{} isko target maanlete h or iske baaad ke ko source maan lete h 

const obj3 = {...obj1,...obj2}//ya ye kar sakte h sabse best h spread wala 
//console.log(obj3) 

//console.log(Object.keys(obj3));
//console.log(Object.values(obj3));


//==========object de structure 18video =========
const course = {
    courseName : "Reactjs",
    coursePrice : "999",
    courseInstructor : "Hitesh SIr"

}

console.log(course.courseName); // ya 
const {courseName} = course

console.log(courseName) //ab direct likh sakte h 


// JSON ===>>  { isme keys or value dono string hoti h 
//     "name": "Sumit",
//     "courseName" :"JAVASCRIPT"

// }

//api array me bhi milti h or uske andarobjects bhi hote h {} object ,[] array
//json ek tarike ka api hi h 





//switch key me hum multiple value check krte h isme hum baar baar if lese lagatethe isse badya switch se chek kr lo 

//ismse jese month wise check krne ke wajaye simple switch se check kr lo sara casematch krta h except default 

const months = 3
switch (months) {
    case 1:
        console.log("January")
        break;
    case 2:
        console.log("February")
        break;
    case 3:
        console.log("March")
        break;
    case 4:
        console.log("april")
        break;
    case 5:
        console.log("May")
        break;

    default:
        console.log("default case match")
        break;
}


//agar month value nahi h string bhi aa sakti h 


const month = "March"
switch (month) {
    case "jan":
        console.log("January")
        break;
    case "feb":
        console.log("February")
        break;
    case "March":
        console.log("March")
        break;
    case 4:
        console.log("april")
        break;
    case 5:
        console.log("May")
        break;

    default:
        console.log("default case match")
        break;
}



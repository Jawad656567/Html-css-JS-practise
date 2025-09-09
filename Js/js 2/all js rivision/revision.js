// // // let a=prompt("Enter A number");

// // // if(a%2==0){
// // //     alert("even");
    
// // // }else {
// // //     alert("odd");
// // // }
// // let b=100;
// // for(let i=0; i<b; i++){
// //    console.log(b);
   
// // }


// // let a="red";

// // if (a=="red"){
// //     console.log("true");
    
// // }else if (a=="blue"){
// //     console.log("false");
// // }else if (a=="green"){
// //     console.log("false");
// // }else {
// //     console.log("false");
// // }

// // let d=1;

// // while(d<10){
// //     console.log(d);
// //     d++;
// // }

// // let alpha=prompt("Enter a character");

// // switch (alpha){
// //     case "a":
// //         console.log("vowel");
// //         break;
// //     case "e":
// //         console.log("vowel");
// //         break;
// //     case "i":
// //         console.log("vowel");
// //         break;
// //     case "o":
// //         console.log("vowel");
// //         break;
// //     case "u":
// //         console.log("vowel");
// //         break;
// //     default:
// //         console.log("consonant");
// //         break;
// // }
// let i=0;
// do{
// console.log(i);
//   i++;  
// }while(i<5);
// //pehle kaam check karegy per logic 


// console.log(typeof "hello"); // Output: string
// console.log(typeof 123); // Output: number
// console.log(typeof true); // Output: boolean
// console.log(typeof undefined); // Output: undefined
// console.log(typeof null); // Output: object
// console.log(typeof Symbol('symbol')); // Output: symbol


// //type conversion
// let o="6";

// console.log(o+6);


// let result = "5" * 2; // JavaScript automatically converts "5" to 5
// console.log(result); // 10


let btn=document.querySelectorAll("button");

for(btns of btn){
  btns.onclick=sayhello;
}

function sayhello(){
  console.log("liked");
  
}
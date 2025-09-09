let h1=document.querySelector("h1");

// setTimeout(()=>{
//     h1.style.color="red";
// },2000);

// setTimeout(()=>{
//     h1.style.color="yellow";
// },3000);

// setTimeout(()=>{
//     h1.style.color="green";
// },4000);


// function changecolor(color,delay){
//     setTimeout(()=>{
//         h1.style.color=color;
//     },delay)
// }

// changecolor("red",2000);
// changecolor("yellow",3000);
// changecolor("green",4000);


// function changecolor(color,delay,nextcolor){
//     setTimeout(()=>{
//         h1.style.color=color;
//         nextcolor();
//     },delay)
// }

// changecolor("red",1000,()=>{
//     changecolor("green",1000,()=>{
//         changecolor("brown",1000);
//     })
// })

//example 2
// function callbck(data){
// let random=Math.floor(Math.random()*10)+1;
// if(random>5){
//     console.log("succes");
    
// }else{
//    console.log("failed");
// }
// }

// callbck("jawad");

// function callbck(data,sucess,fail){
//     let random=Math.floor(Math.random()*10)+1;
//     if(random>5){
//         sucess();
        
//     }else{
//        fail();
//     }
//     }

// callbck("jawad",()=>{
// console.log("SUCEESSSSSSSSSSSSS");

// },()=>{
// console.log("Failed");

// })
        

// function caaal(data){
// return new Promise((resolve,reject)=>{
// let random=Math.floor(Math.random()*10)+1;
// if (random>5){
//    resolve("Yes");
    
// }else{
//     reject("No");
// }
// })
// }

// caaal().then((result)=>{
//     console.log("1st Succes");
//     console.log(result);
    
//     return caaal();
// })
// .then((result)=>{
// console.log("2nd Succes");
// console.log(result);

// return caaal();
// })
// .then((result)=>{
//     console.log("3rd Succes");
//     console.log(result);
    
// })
// .catch((error)=>{
//     console.log("FAILED");
//     console.log(error);
    
// })


// function changecolor(color,delay){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             h1.style.color=color;
//             resolve();
//         },delay)
//     })
// }
   
// changecolor("red",1000).then(()=>{
// return changecolor("yellow",1000);
// })
// .then(()=>{
//     changecolor("brown",1000);
// })
// .catch(()=>{
//     alert("Error");
// })

//synchronous
let a=10;
let b=20;
let c=a+b;
console.log(c);

//step by step runnning

//now asynchrounous

setTimeout(()=>{
    console.log("jawad");
    
},2000)

console.log("saad");//first yai run hoga per setimeout

//to yai bangaya asynchrouns kyonn kyonky sequence mai run nahi howa 

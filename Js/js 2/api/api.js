// //API's 
// // https://dog.ceo/api/breeds/image/random
// // https://catfact.ninja/fact

// let json = `{
//     "fact": "Tigers are excellent swimmers and do not avoid water.",
//     "length": 53
//   }`;

// let jsan=JSON.parse(json);
// console.log(jsan.fact);

// //now change the object to json
// let obj={
//     name:"jawad",
//     age:20,
//     rollno:301
// }

// let objjj=JSON.stringify(obj);
// console.log(objjj);

//now my first fetch of api

let url="https://catfact.ninja/fact";

// fetch(url)
//   .then((jj) => {
//     console.log(jj);
//     return jj.json();
//   })
//   .then((dddd) => {
//     console.log(`data 1 ${dddd.fact}`);
//     return fetch(url);
//   })
//   .then((res) => {
//     return res.json();
//   })
//   .then((data) => {
//     console.log(`data 2 ${data.fact}`);
//     return fetch(url);
//   })
//   .then((ress) => {
//     return ress.json();
//   })
//   .then((data) => {
//     console.log(`data 3 ${data.fact}`);
//   })
//   .catch((err)=>{
//     console.log(err);
    
// })

async function hello(){
    return "Hello World";
}
console.log( hello());
 
async  function helloo(){
    throw("Error in Hello function");
}
console.log( helloo());


async function methds(){
    return "Hello World";
}
methds()
.then((res)=>{
console.log("promise was resolved with value: " +res );

})
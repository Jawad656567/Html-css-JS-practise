let zohaib="zohaib";
let jawad="jawad";
let hafeez="hafeez";
function guess(){

let guesses=document.getElementById("guess").value;
let result=document.querySelector(".result");

if(guesses==zohaib){
result.innerHTML="Congratulation! yes the Zohaib Abbas are Koni";

}else if(guesses==jawad){
    result.innerHTML="da nar sare de";
    
    } else if(guesses==hafeez){
        result.innerHTML="da dasi lag lag nar de";
        
        }else{
    result.innerHTML="No! this is not koni boy"; 
}

}
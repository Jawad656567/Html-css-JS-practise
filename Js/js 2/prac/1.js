let button =document.querySelector("button");
let result = document.querySelector(".result");
let tags=["p","h3","h2","p"];

let edit=false;
let currentdiv=null;


button.addEventListener("click", (event)=> {
    event.preventDefault();
let input = document.querySelectorAll(".inp");
if(edit){

let text=document.querySelectorAll(tags.join(","));
for(let i=0; i<text.length; i++){
 text[i].innerHTML=input[i].value;
}
edit=false;
currentdiv=null;
button.innerHTML="Add Button";
}else{
    let div=document.createElement("div");

for(let i=0; i<input.length; i++){
    let value=input[i].value;
 let p=document.createElement(tags[i]);
 p.innerHTML=value;
 div.appendChild(p);
 result.appendChild(div);
}


let delbtn=document.createElement("button");
delbtn.innerHTML="Delete";
div.appendChild(delbtn);
result.appendChild(div);

let editbtn=document.createElement("button");
editbtn.innerHTML="Edit";   
div.appendChild(editbtn);
result.appendChild(div);

let hr=document.createElement("hr");
div.appendChild(hr);
result.appendChild(div);

delbtn.addEventListener("click",()=>{
result.removeChild(div);
});

editbtn.addEventListener("click",()=>{

let text=document.querySelectorAll(tags.join(","));
for(let i=0; i<text.length; i++){
    input[i].value=text[i].innerHTML;
}
edit=true;
currentdiv=div;
button.innerHTML="UPDATE";
});
}

});


// let son=document.querySelector("h1");

//  function plus (){
//     son.textContent++;
//  }


//  function minus(){
//     if(son.textContent>0){
//         son.textContent--;
//     }else{
//         alert("Xato qivossiz")
//     }
//  }



let son=document.querySelector("h1");
let soz=document.querySelector("h2")

function plus (){
    son.textContent++;
if(son.textContent>33 && son.textContent<66){
    soz.textContent="Alhamdulillah"
}else if (son.textContent>66 && son.textContent<99){
    soz.textContent="Allahu Akbar"
}else if (son.textContent>99){
    son.textContent=0;
    soz.textContent="Subhanallah"
}
}


function reset () {
    son.textContent=0;
    soz.textContent="Subhanallah"
}
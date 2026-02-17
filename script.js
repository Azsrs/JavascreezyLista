let UL = document.querySelector("ul");
let input = document.querySelector("#box")


function läggTill(){
    li_1 = document.createElement("li");
    if (input.value != "") {
    li_1.textContent=input.value;
    UL.appendChild(li_1);
    }
    input.value=""
}

function taBort() {
    let yani = UL.querySelectorAll("li");
    if (yani.length > 0){

        UL.removeChild(yani[0])
    }
}


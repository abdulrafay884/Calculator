let total = document.querySelector(".total")
total.style.backgroundColor = "green";
total.innerText = "" ;
let turn = ""
let prev = ""
let opeartion = ""

let btn = document.querySelectorAll(".btn , .btno");
btn.forEach((num)=>{
    num.addEventListener("click" , ()=> {
     let value = num.innerText || num.dataset.value
     if(!isNaN(value) || value === ".") {
        turn +=value
        total.innerText = prev + " " + opeartion + " " + turn
     }

     else if(value === "C"){
        turn =""
        prev = ""
        total.innerText = 0
     }

     else if(value === "="){
        if(opeartion && prev !== "" && turn !== ""){
            let result;
            let a = Number(prev)
            let b = Number(turn)
            if(opeartion === "+") {
                result = a+b
            }
            else if(opeartion === "-"){
                result = a-b
            }
            else if(opeartion === "*"){
                result = a*b
            }
            else if(opeartion === "/"){
                result = a/b
            }

            total.innerText = prev + " " + opeartion + " " + turn + " =" + result
            turn = result.toString()
            prev = ""
            opeartion =""
        }
     } else{
        if (turn !== ""){
            prev = turn
            turn = ""
        }
        opeartion = value
       total.innerText = prev + " " + opeartion
     }
    })
})


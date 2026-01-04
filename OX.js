let boxes = document.querySelectorAll(".box")
let reset = document.querySelector("#reset")
let newbtn = document.querySelector("#newbtn")
let msgcontainer = document.querySelector(".msgcontainer")
let msg = document.querySelector(".msgp")

let turnO = true

const winpattern = [
    [0,1,2],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
]

const resetgame = () => {
    turnO = true
    enable()
    msgcontainer.classList.add("hide")
}

boxes.forEach((box) => {
    box.addEventListener("click",() => {
        if(turnO){
            box.innerText = "O"
            turnO = false
        }else{
            box.innerText = "X"
            turnO = true
        }
        box.disabled = true

        checkWinner();
    })
})
const disable = () => {
    for (let box of boxes) {
        box.disabled = true
    }
}
const enable = () => {
    for (let box of boxes) {
        box.disabled = false
        box.innerText = ""
    }
}

const showWinner = (winner) => {
    msg.innerText =`Congratulatios You Won...! `
    msgcontainer.classList.remove("hide")
    disable()
}

const checkWinner = () => {
    for ( let pattern of winpattern){
        
        let val1 = boxes[pattern[0]].innerText
        let val2 = boxes[pattern[1]].innerText
        let val3 = boxes[pattern[2]].innerText

        if(val1 != "" && val2 != "" && val3 != ""){
            if(val1 === val2 && val2 === val3){
                showWinner()
            }
        }
    }
}

newbtn.addEventListener("click", resetgame)
reset.addEventListener("click", resetgame)
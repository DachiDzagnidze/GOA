const num = document.getElementById("num")
const usname = document.getElementById("usname")
const monthh = document.getElementById("month")
const yearr = document.getElementById("year")
const cvcid = document.getElementById("cvcid")
const inpname = document.getElementById("inpname")
const cardnum = document.getElementById("cardnum")
const monthinp = document.getElementById("month")
const yearinp = document.getElementById("year")
const cvc = document.getElementById("cvc")
const subbtn = document.getElementById("submit")



subbtn.addEventListener("click", (e) => {
    e.preventDefault()
    const letters = "abcdefghijklmnopqrstuvwxyz"
    if(cardnum.value.trim() === "") {
        cardnum.style.border = "1px solid red"
        console.log("red")

    }
    for(let char of letters) {
        if(cardnum.value.includes(char) || cardnum.value.length !== 16){
            console.log('vaii')
            cardnum.style.border = "1px solid red"
        }else {
            const formatted = cardnum.value.replace(/\D/g, "").replace(/(.{4})/g, "$1 ").trim();
            num.textContent = formatted || "0000 0000 0000 0000";
        }
        }
    
    const nums = "1234567890"
    if(inpname.value.trim() === "") {
        inpname.style.border = "1px solid red"
        console.log("red")
        }
        for(let i of nums) {
        if(inpname.value.includes(Number(i))) {
            console.log(23)
            inpname.style.border = "1px solid red"

        }else {
            usname.textContent = inpname.value
        }
    }








//aqedan
    if(monthinp.value.trim() === "") {
        monthinp.style.border = "1px solid red"
        console.log("red")
    }
    for(let mon of letters) {
        if(monthinp.value.includes(mon) || monthinp.value.length !== 2){
            console.log('vaii')
            monthinp.style.border = "1px solid red"
        }else{
            monthh.textContent = monthinp.value
        }}

    if(yearinp.value.trim() === "") {
        yearinp.style.border = "1px solid red"
        console.log("red")
    }
    for(let ye of letters) {
        if(yearinp.value.includes(ye) || yearinp.value.length !== 2){
            console.log('vaii')
            yearinp.style.border = "1px solid red"
        }else{
            yearr.textContent = yearinp.value
        }}

//aqamde


    if(cvc.value.trim() === "") {
        cvc.style.border = "1px solid red"
        console.log("red")
    }
    for(let charr of letters) {
        if(cvc.value.includes(charr) || cvc.value.length !== 3){
            console.log('vaii')
            cardnum.style.border = "1px solid red"
        }else{
            cvcid.textContent = cvc.value
        }
    }
    


})
function addfun() {
    let value1=document.getElementById("value1").value
    let value2=document.getElementById("value2").value
    let output = Number(value1)+Number(value2)
    document.getElementById("kani").innerHTML=output
}
function subfun(){
       let value1=document.getElementById("value1").value
    let value2=document.getElementById("value2").value
    let output = Number(value1)-Number(value2)
    document.getElementById("kani").innerHTML=output
}
function mulfun(){
    let value1=document.getElementById("value1").value
    let value2=document.getElementById("value2").value
    let output = Number(value1)*Number(value2)
    document.getElementById("kani").innerHTML=output
}
function divfun(){
    let value1=document.getElementById("value1").value
    let value2=document.getElementById("value2").value
    let output = Number(value1)/Number(value2)
    document.getElementById("kani").innerHTML=output
}

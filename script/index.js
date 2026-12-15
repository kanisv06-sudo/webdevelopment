function colorchange(){
    document.getElementById('calltag').style.color='blue'
   
    document.body.style.backgroundColor='red'
    let vote=18
    let age=18
    if(age>=vote){
        console.log('you are major');
         document.getElementById('kani').innerText='you are major'
    }
    else{
        console.log('you are minor');
         document.getElementById('kani').innerText='you are minor'
    }
}
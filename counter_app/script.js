let counterDisplay=document.getElementById("count");
let addBtn=document.getElementById("add");
let subBtn=document.getElementById("sub");
let numberInput=document.getElementById("number");
let resetBtn=document.getElementById("reset");

let count=0;
counterDisplay.textContent = count;

addBtn.addEventListener("click", function(){
    let step=Number(numberInput.value) || 1;
    count+=step;
    counterDisplay.textContent=count;
    
});

subBtn.addEventListener("click", function(){
        let step=Number(numberInput.value) || 1;
        
    count-=step;
    counterDisplay.textContent=count;
});

resetBtn.addEventListener("click",function(){
    count=0;
    counterDisplay.textContent=count;
    numberInput.value = "";

});
function updateCount(delta){
    count += delta;
    counterDisplay.textContent = count;
}



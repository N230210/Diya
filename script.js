if(sessionStorage.getItem("visited")!=="yes"){
    sessionStorage.setItem("visited","yes");
    alert("welcome to Diya Fashion Store");
    let choice=confirm("would you like to explore our collections?");
    if(choice){
        alert("enjoy shopping");
    }
    else{
        alert("enjoy");
    }
    let name=prompt("please enter your name:");
    if(name!==null && name.trim()!==""){
        alert('welcome'+name+"!");
    }
    else{
        alert("welcome,guest");
    }
}
let count=0;
let addbtn=document.getElementsByClassName("addbtn");
let cart=document.getElementsByClassName("count")[0];
for(let i=0;i<addbtn.length;i++){
addbtn.addEventListener("click",
    function(){
        count++;
        cart.textContent=count;
    }
)
};
/*
let theme=getElementById("theme");
theme.addEventListener("click",function(){
    document.body.classList.toggle("dark");
})*/

let y=document.getElementById("year");
y.textContent=new Date().getFullYear();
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
let music=document.getElementById("bgmusic");
let musicbtn=document.getElementById("musicbtn");
musicbtn.addEventListener("click",
    function(){
        if(music.paused){
            music.play();
            musicbtn.innerText="play music";
        }
    }
);
let count = Number(localStorage.getItem("cartCount")) || 0;

let addbtn = document.getElementsByClassName("addbtn");
let cart = document.getElementById("count");

// Display existing cart count
if (cart) {
    cart.textContent = count;
}

// Add click event to every button
for (let i = 0; i < addbtn.length; i++) {

    addbtn[i].addEventListener("click", function() {

        count++;

        localStorage.setItem("cartCount", count);

        if (cart) {
            cart.textContent = count;
        }

        alert("Product added to cart!");

    });
}
let theme = document.getElementById("theme");

theme.addEventListener("click", function() {

    document.body.classList.toggle("dark");

});
/*
let theme=getElementById("theme");
theme.addEventListener("click",function(){
    document.body.classList.toggle("dark");
})*/

let y=document.getElementById("year");
y.textContent=new Date().getFullYear();
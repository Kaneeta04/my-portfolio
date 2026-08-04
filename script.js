let button = document.getElementById("btn");
button.addEventListener("click", function(){
    alert("Button clicked!");
});
let heading = document.getElementById("title");
heading.innerHTML = "Welcome To My Portfolio";
let topBtn = document.getElementById("topBtn");
topBtn.addEventListener("click", function(){
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
});
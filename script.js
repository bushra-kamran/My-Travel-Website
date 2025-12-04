//about section
var a = document.getElementsByClassName("heading")[0];
a.addEventListener('mouseover' , ()=>{
    a.style.color = "midnightblue";
    a.textContent = "Welcome to Travelista"
});
a.addEventListener("mouseleave" , ()=>{
     a.style.color = "black";
    a.textContent = "Welcome to Dream Travel"
});
//btn
var b = document.getElementsByClassName("btn")[0];
b.addEventListener('click',()=>{
    alert('Welcome to my Website')
});
//h1 
var c = document.getElementsByClassName("h1")[0];
c.addEventListener('mouseover' , ()=>{
    c.style.color = "midnightblue";
    c.textContent = "Discover the world:Your Next Adventure Awaits"
});
c.addEventListener("mouseleave" , ()=>{
     c.style.color = "black";
    c.textContent = "Welcome to Dream Travel"
});
//images
//img 1
var imgdiv = document.getElementsByClassName("img1")[0];
var image = imgdiv.querySelector("img");
imgdiv.addEventListener('mouseover' , ()=>{
    image.setAttribute("src" , "images/japan 2.jpeg");
});

imgdiv.addEventListener('mouseleave', ()=>{
    image.setAttribute("src" , "images/japan.jpg")
});
//img2
var div = document.getElementsByClassName("img2")[0];
var pic = div.querySelector("img");
div.addEventListener('mouseover' , ()=>{
    pic.setAttribute("src" , "images/italy pic 2.jpg");
});

div.addEventListener('mouseleave', ()=>{
    pic.setAttribute("src" , "images/Italy.jpg")
});
//img3
var box = document.getElementsByClassName("img3")[0];
var picx = box.querySelector("img");
box.addEventListener('mouseover' , ()=>{
    picx.setAttribute("src" , "images/auslia pic.jpg");
});

box.addEventListener('mouseleave', ()=>{
    picx.setAttribute("src" , "images/australia.webp");
});
//img4
var boxx = document.getElementsByClassName("img4")[0];
var picxx = boxx.querySelector("img");
boxx.addEventListener('mouseover' , ()=>{
    picxx.setAttribute("src" , "images/egypt 2.jpeg");
});

boxx.addEventListener('mouseleave', ()=>{
    picxx.setAttribute("src" , "images/egypt.jpg");
});
//contact form
let contact = document.getElementsByClassName("submit-btn")[0];
contact.addEventListener('click', () => {
    //contact.textContent = "Your booking is complete! Pack your bags and start your adventure!"
    alert('Your booking is complete! Pack your bags and start your adventure!')
});
contact.addEventListener('mouseover', () => {
    contact.textContent = "submit booking"
});
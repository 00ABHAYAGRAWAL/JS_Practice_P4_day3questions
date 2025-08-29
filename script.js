function addHeading(){
let container = document.getElementById("container");
container.innerHTML = "<h1> MERN STACK <h1>" + container.innerHTML;
}

function firstH1(){
    let firstH1 = document.getElementById("first");
    console.log(firstH1.textContent);
}

function clock(){
    let date = new Date;
    let h = date.getHours();
    let m = date.getMinutes();
    let s = date.getSeconds();
    let ms = date.getMilliseconds();
    let ampm = h >= 12 ? "PM" : "AM";

    let time = h + ":" + m + ":" + s + ":" + ms + ":" + ampm + ":";

    setTimeout(()=>{
        clock();
    },);

    document.getElementById("clock").innerHTML = time;
}

function changeText(){
    let text = document.getElementById("Text").
    innerHTML = "welcome to Elevation academy" 
}

function hideText(){
    document.getElementById("text").style.display = "none";
}

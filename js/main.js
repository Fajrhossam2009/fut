let body=document.body
let no=document.getElementsByClassName("c")[0]
let no1=document.getElementsByClassName("c")[1]
let no2=document.getElementsByClassName("c")[2]
let no3=document.getElementsByClassName("c")[3]
let no4=document.getElementsByClassName("c")[4]
let no5=document.getElementsByClassName("c")[5]
let no6=document.getElementsByClassName("c")[6]
let no7=document.getElementsByClassName("c")[7]
let no8=document.getElementsByClassName("c")[8]
let light=document.getElementById("light")
let dark=document.getElementById("dark")                
dark.addEventListener("click",function(){
 body.style.backgroundColor="black"
 light.classList.remove("hide") 
 no.style.color="white"
 no1.style.color="white"
 no2.style.color="white"
 no3.style.color="white"
 no4.style.color="white"
 no5.style.color="white"
 no6.style.color="white"
 no7.style.color="white"
 no8.style.color="white"
 dark.classList.add("hide")
})
light.addEventListener("click",function(){
 body.style.backgroundColor="rgb(253, 253, 253)"
 dark.classList.remove("hide")
  body.style.color="black"
 light.classList.add("hide")
 no.style.color="black"
 no1.style.color="black"
 no2.style.color="black"
 no3.style.color="black"
 no4.style.color="black"
 no5.style.color="black"
 no6.style.color="black"
 no7.style.color="black"
 no8.style.color="black"
})



let bun=document.getElementById("bun")
window.onscroll=function(){
    if(scrollY>=400){
    bun.classList.remove("hide")
    }
    else{
    bun.classList.add("hide")
    }
}

bun.onclick=function(){
    scroll({
        left:0,
        top:0,
        behavior:"smooth",

    })
}


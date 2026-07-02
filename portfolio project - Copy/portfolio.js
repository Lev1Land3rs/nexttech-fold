const bar = document.querySelector('.Navba')
const opener = document.querySelector('.navimg')
const items = document.querySelectorAll('.navitem')
const ids = ["postone","About-Me","Project","Resume","id5"]
let bulletin = document.querySelector('.bulletinboard')


opener.addEventListener("click", function () {
    bar.style.display = "flex"

})

items.forEach((section,index) =>{
section.onclick = function(){
    bar.style.display ="none"
    bulletin.style.animation = "Minimize 1.5s ease-in-out forwards"
    setTimeout(function(){
        bulletin.style.display = "none"
        const targetSticky = document.getElementById(ids[index])
        targetSticky.style.display = "flex"
        targetSticky.style.animation = "Maximize 1.4s ease-in-out forwards"
    },1400)

    
    //alert(ids[index])

    
}


})



ids.forEach((section,index) => {
section.onclick = function(){
    window.location.href = `#${ids[index]}`

}
 
})




const text = "Levi's Portfolio";
const element = document.getElementById("myportfolio");

let index = 0;

function type() {
    if (index < text.length) {
        element.textContent += text.charAt(index);
        index++;
        setTimeout(type, 110);
    }
}

type();

//  console.log(window.Object.body)

// const para=document.getElementById("para")
// console.log(para)
// para.style.background="red"

// const container = document.getElementsByClassName
// ("container");
// console.log(container)
// container[0]style.background="blue"
// container[1].style.background="red"

// const btn=document.getElementsByTagName("button");
// btn[0].style.background="green"
// btn[1].style.background="red"

document.querySelector(".container").style.background="red"
document.querySelector("button").style.background="red"
const container=document.querySelectorAll(".container");
console.log(container)
container.forEach((item)=> {
    item.style.background="red"
    
})

    

const button= document.querySelectorAll('button');
console.log(button);

button.forEach((item) => {
    item.style.backgroundColor = 'red';
});

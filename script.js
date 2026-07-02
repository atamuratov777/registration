const h1ele=document.getElementById("33")
function changeInput(e){
    console.log(e.target.value)
    console.log("sss")
    h1ele.innerHTML+=`<h1 class="h1text">${e.target.value}</h1>`
    e.target.value=""
}
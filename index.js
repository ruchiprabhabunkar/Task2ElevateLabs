const inputVal = document.getElementById("input")
const listContaier = document.getElementById("list-container")

function addTask(){
    if(inputVal.value ===""){
        alert("you  must write something")
    }
    else{
        let li = document.createElement("li")
        li.innerHTML = inputVal.value
        listContaier.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span)
    } 
    inputVal.value=""
    saveData()
}

listContaier.addEventListener("click",function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked")
         saveData();

    }
    else if(e.target.tagName==="SPAN"){
 e.target.parentElement.remove()
  saveData()
    }
},false)


function saveData(){
    localStorage.setItem("data", listContaier.innerHTML)
}
function showTask(){
    listContaier.innerHTML = localStorage.getItem("data")
}
showTask()
import {m} from "./m.js";
export function render(data) {
    window.data=m
    //  list render
    const list=document.getElementById("tasks-list")
    list.innerHTML=""
    data.forEach(bit => {
        const li=document.createElement("li")
        li.innerHTML=`<span>${bit.name}</span>
        <input type="checkbox" class="checkbox" onchange="swap('${bit.id}',data)">
        <button onclick="del('${bit.id}',data)" class="btn">Delete</button>`
        li.querySelector(".checkbox").checked=bit.statue
        list.appendChild(li)
    });
    // filter buttons style
    document.querySelectorAll(".filter-btn").forEach(btn=>{
        if(btn.innerText===chosenFilter){
            btn.classList.add("chosen")
        }else{
            btn.classList.remove("chosen")
        }
    })

    set(m)
}
// add btn and input event listener
function set(data) {
    const addbtn  =document.getElementById("add")
    const bar =document.getElementById("input")
    addbtn.onclick=()=>{
        add(bar.value,data)
        bar.value=""
    }
    bar.onkeydown=(e)=>{
        if(e.key==="Enter"){
            add(bar.value,data)
            bar.value=""
        }
    }

}
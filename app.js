import { m, delm,addm,swapm } from "./m.js";
import { render} from "./v.js";
// global functions(html used)
window.del=del;
window.add=add;
window.swap=swap;
window.init=init;
window.chosenFilter="all";
// delete function
function del(id,arr) {
    delm(id,arr)
    init(chosenFilter)
}
// add function
function add(task,arr) {
    if(task !==""){
        addm({"id":Date.now(), "name": task, "statue":false},arr)
        init("all")
    }else {
        alert("task is empty")
    }
}
// filtering tasks function
function chose(arr,filter){
    if(filter=="all"){
        return arr
    }else if(filter==="done"){
        return arr.filter(element=>element.statue===true)
    }else if(filter==="pending"){
        return arr.filter(element=>element.statue===false)
    }
}
// check function
function swap(id,arr) {
    swapm(id,arr)
    init(chosenFilter)
}
// run function
function init(filter) {
    chosenFilter=filter
    render(chose(m,filter),filter)
}
// initial render
init(chosenFilter)
// tasks list data
export const m=JSON.parse(localStorage.getItem('data'))
// data update function
function update(arr,data) {
    localStorage.removeItem(data)
    localStorage.setItem(data, JSON.stringify(arr))
    
}
// data manipulation functions
/// delete function
export function delm(id,arr) {
    arr.forEach((element,index) => {
        if(element.id==id){
            arr.splice(index,1)
        }
    });
    update(arr,'data')
}
/// add function
export function addm(task,arr) {
    arr.push(task)
    update(arr,'data')
}
/// check function
export function swapm(id,arr){
    arr.forEach(element => {
        if(element.id==id){
            element.statue=!element.statue
        }
    });
    update(arr,'data')
}
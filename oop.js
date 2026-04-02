class Model {
    constructor(id,name) {
        this.id = id;
        this.name = name;
    }
    update(arr,data) {
    localStorage.clear()
    localStorage.setItem(data, JSON.stringify(arr))
    }
}
class view{
    constructor() {
        this.list=document.getElementById("id")
    }
}


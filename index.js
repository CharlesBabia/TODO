const textarea = document.querySelector('textarea');
const addBtn = document.getElementById('addBtn');
const todoContainer = document.querySelector('.todoContainer');

let todoList = []

function initialLoad(){
    if (!localStorage.getItem('todos')) {
        return;
    }
    const todos = JSON.parse(localStorage.getItem('todos'))
    todoList = todos.todoList
    updateUI()

}

initialLoad();


function addTodo() {

    const todo = textarea.value;
    
    if (!todo) {
        return;
    }
    console.log('Add todo: ', todo)
    todoList.push(todo)
    textarea.value = ''
    updateUI()
}

function editTodo(index){
    textarea.value = todoList[index];
    todoList = todoList.filter((element, elementIndex) => {
        if(index === elementIndex){ return false;}
        return true;
    })
}

function deleteTodo(index) {
    console.log('Delete todo: ', index)
    todoList = todoList.filter((element, elementIndex) => {
        if(index === elementIndex){ return false;}
        return true;
    })
    updateUI()

}

function updateUI() {
    let newInnerHTML = ''
    todoList.forEach((todoElement, todoIndex) => {
        newInnerHTML += `
        <div class="todo">
                <p>${todoElement}</p>
                <div class="btnContainer">
                    <i class="fa-solid fa-trash" onClick="deleteTodo(${todoIndex})"></i> 
                    <i class="fa-solid fa-pen-to-square" onClick="editTodo(${todoIndex})"></i>
                    
                </div>
        </div>`
    })

    todoContainer.innerHTML = newInnerHTML

    //to save to local storage
    localStorage.setItem('todos', JSON.stringify({ todoList }))
}

addBtn.addEventListener('click', addTodo) 
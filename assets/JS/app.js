let cl = console.log;

let todoform = document.getElementById('todoform');
let todoitem = document.getElementById('todoitem');
let todocointainer = document.getElementById('todocointainer');
let btnaddtodo = document.getElementById('btnaddtodo');
let btnupdatetodo = document.getElementById('btnupdatetodo');

let todoarr;
if(localStorage.getItem('todosarr')){
    todoarr = JSON.parse(localStorage.getItem('todosarr'));
}
else{
    todoarr = [];
}

function setarrtolocalstorage(){
    localStorage.setItem('todosarr', JSON.stringify(todoarr));
}

function sweetalert(msg,icon){
        Swal.fire({
            title: msg,
            icon: icon,
            timer:3000
    });
}

//Read
function createlist(arr){
    let result = ` <ul class="list-group">`;

    arr.forEach((ele) =>{
        result+= `
            <li id = "${ele.todoId}" class="list-group-item d-flex justify-content-between align-items-center">
                        <strong>${ele.todoItem}</strong>
                        <div>
                            <i onclick="onEdit(this)" class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
                            <i onclick="onRemove(this)" class="fa-solid fa-trash fa-2x text-danger"></i>
                        </div>
            </li>
        
        `
    })
    result+='</ul>'
    todocointainer.innerHTML = result;
}
createlist(todoarr)


//create
function onaddtodo(eve){
    eve.preventDefault();

    let todoobj = {
        todoItem: todoitem.value,
        todoId: Date.now().toString()
    }
    todoform.reset();
    todoarr.push(todoobj);
    setarrtolocalstorage();

    let li = document.createElement('li');
    li.id = todoobj.todoId;
    li.className = 'list-group-item d-flex justify-content-between align-items-center';
    li.innerHTML =`
            <strong>${todoobj.todoItem}</strong>
            <div>
                <i onclick="onEdit(this)" class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
                <i onclick="onRemove(this)" class="fa-solid fa-trash fa-2x text-danger"></i>
            </div>
    `

    let ul = document.querySelector('#todocointainer ul');
    ul.append(li);

    sweetalert(`The ${todoobj.todoItem} added succesfully...`, 'success')
}

//Remove
function onRemove(eve){
    let Remove_ID = eve.closest('li').id;
    
    let getindex = todoarr.findIndex((i) => i.todoId === Remove_ID);
    todoarr.splice(getindex,1);
    setarrtolocalstorage();

    eve.closest('li').remove();

    sweetalert(`The Item remove succesfully...`, 'error');
}

// Edit
let EDIT_ID
function onEdit(eve){
    EDIT_ID = eve.closest('li').id;
    let EDIT_OBJ = todoarr.find((obj) => obj.todoId === EDIT_ID);

    todoitem.value = EDIT_OBJ.todoItem;

    btnaddtodo.classList.add('d-none')
    btnupdatetodo.classList.remove('d-none')
}

function onupdatetodo(eve){
    let UPDATED_OBJ = {
        todoItem: todoitem.value,
        todoId: EDIT_ID
    }

    let getindex = todoarr.findIndex((i) => i.todoId === EDIT_ID);
    todoarr[getindex] = UPDATED_OBJ;

    let li = document.getElementById(EDIT_ID).firstElementChild;
    li.innerText = UPDATED_OBJ.todoItem;

    setarrtolocalstorage();

    todoform.reset();
    btnaddtodo.classList.remove('d-none')
    btnupdatetodo.classList.add('d-none')

    sweetalert('todo item updated successfully...', 'success')
}

todoform.addEventListener('submit', onaddtodo)
btnupdatetodo.addEventListener('click', onupdatetodo)

const form = document.querySelector('form');


const listcontent = document.querySelector('.listcontent');


const input = document.querySelector('input');

form.addEventListener('submit', (e) => {

    e.preventDefault();

    const text = input.value.trim();

    if (text == "") {
        return;
    }

    const parent = document.createElement('div');

    parent.style.marginTop = '20px'

    const task = document.createElement("span");

    task.textContent = text;

    task.style.marginRight = "50px"

    task.style.border='2px solid ';

    task.style.width = '150px';

    task.style.overflow = "hidden";


    task.style.padding = "5px"

    task.style.fontWeight = "bolder"

    const deletee = document.createElement('button');


    deletee.textContent = "Delete"


    deletee.style.padding = "5px"

    deletee.style.fontWeight = "bolder"


    const done = document.createElement('button');


    done.textContent = "Done"


    done.style.marginRight = "50px";

    done.style.padding = "5px"

    done.style.fontWeight = "bolder"


    parent.append(task, done, deletee);



    listcontent.append(parent);


    deletee.addEventListener('click',()=>{

        parent.remove();
    })

    done.addEventListener('click',()=>{


        task.style.textDecoration = 'line-through';

        task.style.color = 'grey'
    })

    form.reset();

})
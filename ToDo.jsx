// import {useState} from 'react'

// export default function ToDo(){
//     let [Todo , setTodo] = useState(["sampleTest"]);
//     let [newTodo , setnewTodo] = useState([""]);
    
//     let addnewTask = ()=> {
//         setTodo([...Todo, newTodo]);
        
//     };

//     let updateTodoValue = (event)=> {
//         setnewTodo(event.target.value);
//     };

//     return(
//         <>
//         <div>
//         <input placeholder="enter new todo" value = {newTodo} onChange = {updateTodoValue}></input>
//         <button onClick = {addnewTask}>Add Task</button>
//         <br></br>
//         <br></br>
//         <br></br>
//         <br></br>
        
//         <hr></hr>
//         <br></br>
//         <br></br>
        

//         <h4>ToDo List</h4>
//         <ul>
//             {Todo.map((todo) => {
//                    return <li>{todo}</li>
//                 })
//             }
//         </ul>
//         </div>
//         </>
//     );
// }

import {useState} from 'react'

import { v4 as uuidv4 } from 'uuid';

export default function ToDo(){
    let [todo , settodo] = useState([{task : "sampleText" , id : uuidv4() , isDone : false}])
    let [newtodo , setnewtodo] = useState("")

    let addnewTask = () => {
        settodo([...todo , {task : newtodo , id : uuidv4()}]);
        setnewtodo("");
    }

    let updatetodovalue = (event) => {
        setnewtodo(event.target.value);
    }


    //  let deleteValue = (id) => {
    //     settodo(todo.filter((todo) => todo.id !== id))
    // }
    // upar vala bhi sahi hai but neeche vala jyada acha hai kyuki usme prevtodo use kiya hai jo ki best practice hai
    // q ke upar vale me todo ki current state pe hi kaam ho raha hai aur agar multiple state
    //  updates ho rahe ho to wo problem create kar sakta hai
    //isliye neeche vale me prevtodo use karna better hai
    // q ke aisa krne pr react khud hume ek current updated state de deta hai jisse hum kaam kr sakte hai
    // mtlb prevtodo ko react value dega hum nhi
    let deleteValue = (id) => {
        settodo((prevtodo) => prevtodo.filter((todo) => todo.id !== id))
    };






    let upperCaseAll = () => {
        settodo( (prevTodo) => (
            prevTodo.map((todo) => {
            return {
                ...todo, 
                task: todo.task.toUpperCase(),
            };
    }
)
        )
    )
    };

// upar vale or neche vale me ek he farak hai 
// curly braces ka, prevtodo => ke bad vale ka 
// ab bat ye hai na ke jo map function hai ye array return krta hai always 
// tho jb maine { } tho maine return statement nhi likhi 
// jis vajha se undefined return hua todo ke andar 
// or maine next jha bhi todo pr map lagaya tho vo undefined pr map laga or error aagya 
// agr return nhi likhna tho { } ki jagah ( ) use krna chahiye tha




// settodo( (prevTodo) => {
//             prevTodo.map((todo) => {
//             return {
//                 ...todo, 
//                 task: todo.task.toUpperCase(),
//             };
//     })
//         })
//




let upperCaseOne = (id) => {
        settodo( (prevTodo) => (
            prevTodo.map((todo) => {
                if(todo.id === id)
                {
            return {
                ...todo, 
                task: todo.task.toUpperCase(),
                    };
                }
                else 
                  return todo;
    })
        ))
    };

    let done = (id) => {
        settodo ( (prevtodo) => (
            prevtodo.map ( (todo) => {
                if (todo.id === id) {
                    return {
                        ...todo,
                        isDone : true,

                    }
                }
                else 
                    return todo; 
            })
        ))
    }




    return(
        <>
        <input placeholder='enter task' value = {newtodo} onChange = {updatetodovalue}></input>
        <button onClick={addnewTask}>Add Task</button>
        <h3>To Do List</h3>
        <br></br>
        <hr></hr>
        <ul>
            {todo.map((todo) => (
                <li key={todo.id}>
                  <span> {todo.task} </span>
                  &nbsp;
                  <button onClick={() => deleteValue(todo.id)}>Delete</button>
                    &nbsp;&nbsp;&nbsp;&nbsp;
                    {/* <button onClick={() => upperCaseOne(todo.id)}>Upper Case</button> */}
                    <button onClick={() => done(todo.id)}>Mark as Done</button> 
                </li>
            ))}
        </ul>
        <br></br>
        <br></br>
        <button onClick={upperCaseAll}> UpperCase All Task</button>
        </>
    );
}



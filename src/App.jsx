import { useState,useEffect } from 'react'
import Navbar from './Components/Navbar'
import { v4 as uuidv4 } from 'uuid';
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { ToastContainer, toast } from 'react-toastify';

function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setShowFinished] = useState(true)

  useEffect(() => {
    let todoString = localStorage.getItem("todos")

    if(todoString)
    {
    let todos = JSON.parse(localStorage.getItem("todos"))
    setTodos(todos)
  }
  }, [])


  const saveToLS = (newTodos) => {
    localStorage.setItem("todos",JSON.stringify(newTodos))
  }

  const toggleFinished = (e)=>{
    setShowFinished(!showFinished)
  }

  const handleAdd = () => {
    // setTodos([...todos,{id:uuidv4(), todo, isCompleted:false}])
    let newTodos = [...todos,{id:uuidv4(), todo, isCompleted:false}]
    setTodos(newTodos)
    setTodo("")
    saveToLS(newTodos)
            toast('Todo saved successfully!', {
             position: "top-right",
             autoClose: 5000,
             hideProgressBar: false,
             closeOnClick: false,
             pauseOnHover: true,
             draggable: true,
             progress: undefined,
             theme: "light",
            //  transition: Bounce,
            });
  }

  const handleEdit = (e,id) => {
    let t = todos.filter(i=>i.id === id)
    // console.log(t,t[0].todo)
    setTodo(t[0].todo)

    let newTodos = todos.filter(item=>{
      return item.id!== id
    });
    setTodos(newTodos);
    saveToLS(newTodos)
  }

  const handleDelete = (e,id) => {
    let newTodos = todos.filter(item=>{
      return item.id!== id
    });
    setTodos(newTodos);
    saveToLS(newTodos)
    toast('Todo deleted successfully!', {
             position: "top-right",
             autoClose: 5000,
             hideProgressBar: false,
             closeOnClick: false,
             pauseOnHover: true,
             draggable: true,
             progress: undefined,
             theme: "light",})
  }
   
  const handleChange = (e)=>{
    setTodo(e.target.value)
  }

  const handleCheckbox = (e) => {
    // console.log(e,e.target)
    let id = e.target.name;
    // console.log(`The id id ${id}`)
    let index = todos.findIndex(item=>{
      return item.id === id;
    })
    // console.log(index)
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos)
    saveToLS(newTodos)
    // console.log(newTodos)
  }
  
  return (
    <>
    <ToastContainer
      position="top-right"
      autoClose={5000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick={false}
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="light"
      // transition={Bounce}
      />      
      <Navbar />
      <div className=" mx-3 md:container md:mx-auto my-5 rounded-xl p-5 bg-violet-100 min-h-[80vh] md:w-[40%]">
      <h1 className='font-bold text-center text-3xl'>RecTask - Manage your task at one place</h1>
        <div className="addTodo my-5 flex flex-col gap-4">
          <h2 className='text-2xl font-bold'>Add a Todo</h2>
          <div className="flex">
          <input onChange={handleChange} value={todo} className='bg-white w-full rounded-full px-5 py-1' type="text" />
          <button onClick={handleAdd} disabled={todo.length<=3} className='bg-violet-800 hover:bg-violet-950 disabled:bg-violet-400 mx-2 p-4 py-2 text-sm font-bold text-white rounded-full '>Add</button>
          </div>
        </div>
        <input className='my-4' id='show' onChange={toggleFinished} type="checkbox"checked={showFinished}  />
        <label className='mx-2' htmlFor="show">Show Finished</label>
          <div className='h-[1Px] bg-black opacity-45 w-[90%] mx-auto my-2'></div>
        <h2 className='text-2xl font-bold'>Your Todos</h2>
        <div className="todos">
          {todos.length === 0 && <div className='m-5'>No Task to Display</div> }
          {todos.map(item=>{
            
         
         return (showFinished || !item.isCompleted ) && <div key={item.id} className="todo flex justify-between my-3">
          <div className='flex gap-4'>
          <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} id="" />
            <div className={item.isCompleted?"line-through":""}>{item.todo}</div>
              </div>
            <div className="buttons flex h-full">
              <button onClick={(e)=>handleEdit(e,item.id)} className='bg-violet-800 hover:bg-violet-950 p-3 py-1 text-sm font-bold text-white rounded-md mx-1'><FaEdit /></button>
              <button onClick={(e)=>{handleDelete(e,item.id)}} className='bg-violet-800 hover:bg-violet-950 p-3 py-1 text-sm font-bold text-white rounded-md mx-1'><MdDelete /></button>
            </div>
          </div>
           })}
        </div>

      </div>
    </>
  )
}

export default App

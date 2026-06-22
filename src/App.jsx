// import React from "react"
import { useState } from "react"


const App = () => {
  const [val, setVal] = useState('')
  const [todo, setTodo] = useState([ ])
  function addTodo() {
    setTodo([...todo, { title: val, id: Date.now() }])
    setVal('')
  }
  console.log(todo)
  return (
    <>
      <h1 className='text-center mt-10 font-bold'>Todo App</h1>
      <div className='text-center mt-20'>
        <input type='text' placeholder='enter task' value={val} className='border border-1 border-slate-950 bg-slate-300 mr-10' onChange={(e) => { setVal(e.target.value); console.log(val) }} />
        <button className='bg-lime-500 p-2 m-2' onClick={addTodo}>Add</button>
      </div>
      <div className="text-center bg-yellow-400 mt-3">
        {
          todo.map((item)=><div className=""key={item.id}>{item.title}</div>)
        }
      </div>
    </>
  )
}
export default App
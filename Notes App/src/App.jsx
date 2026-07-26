import React, {useState} from 'react'

const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()

    const copyTask = [...task];
    copyTask.push({title,details})
    setTask(copyTask)

    setTitle('')
    setDetails('')
  }

  return (
    <div className='h-screen lg:flex bg-black text-white'>
      <form onSubmit={(e) => {
        submitHandler(e)
      }} className='flex gap-4 lg:w-1/2 flex-col items-start p-10'>
        <h1 className='text-4xl font-bold'>Add Notes</h1>

          <input 
        type="text" 
        placeholder="Enter Notes Heading"  
        className='px-5 w-full font-medium py-2 border-2 outline-none rounded'
        value={title}
        onChange={(e)=>{
          setTitle(e.target.value);
        }}
        />

        <textarea
        type="text" 
        className='px-5 w-full h-32 font-medium py-2 border-2 outline-none rounded' 
        placeholder="write Details here"
        value={details}
        onChange={(e)=>{
          setDetails(e.target.value)
        }}
        />

        <button 
        className='bg-white font-medium w-full active:scale-95 text-black px-5 py-2 outline-none rounded'>
          Add Notes
        </button>
      </form>

      <div className='lg:w-1/2 lg:border-l-2 p-10'>
      <h1 className='text-4xl font-bold'>Recent Notes</h1>
      <div className='flex flex-wrap items-start justify-start gap-5 mt-6 h-full overflow-auto'>
        {task.map(function(elem,idx){

          return <div key={idx} className='h-52 w-40 rounded-xl text-black bg-cover px-4 py-6 bg-[url("https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png")]'>
            <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
            <p className='mt-4 leading-tight font-medium text-gray-500'>{elem.details}</p>
          </div>
        })}
      </div>
      </div>
    </div>
  )
}

export default App

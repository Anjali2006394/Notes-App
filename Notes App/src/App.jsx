import React from 'react'

const App = () => {
  return (
    <div className='h-screen bg-black text-white'>
      <form className='flex justify-between items-start p-10'>
        <div className='flex w-1/2 bg-red-500 gap-4 items-start flex-col'>
          <input 
        type="text" 
        placeholder="Enter Notes Heading" 
        className='px-5 w-full py-2 border-2 rounded'
        />
        <input 
        type="text" 
        className='px-5 w-full h-20 py-2 border-2 roundedi' 
        placeholder="write Details" 
        />
        <button className='bg-white w-full text-black px-5 py-2 rounded'>Add Notes</button>
        </div>
        <img className='h-60'src="https://png.pngtree.com/png-vector/20250601/ourmid/pngtree-yellow-sticky-note-pinned-with-red-pushpin-on-white-background-png-image_16441782.png"></img>
      </form>
    </div>
  )
}

export default App

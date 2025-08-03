import React, { useRef, useState } from 'react'
import { Edit } from '../edit/Edit';


const MovieCard = ({data, deleteMovie}) => {
    const[selectedMovies, setSelectMovies]=useState(data)
    const dialogRef=useRef(null)
function handleEditMovie(){
    setSelectMovies(data)
    dialogRef.current.showModal()
    console.log(data)
}
 function closeDialoe(){
    dialogRef.current.close();
   
 }

 const formattedDate = new Date(data.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  return (
    <div className='mx-auto w-[300px] overflow-hidden rounded-xl bg-white shadow-md flex flex-col ' >
        <div className=''>
            <img src={data.thumbnail} alt="" className='h-48 w-96 object-cover' />
        </div>
        <div className='text-2xl text-gray-900  hover:bg-amber-700 p-2 border-b-2 border-gray-950'>
            {data.title}
        </div>
        <div className='p-[20px] hover:bg-gray-900 hover:text-gray-50'>
            {data.description}
        </div>
        <div className='p-[20px] hover:bg-blue-400 hover:text-gray-50'>
            {formattedDate}
        </div>
        <div className='flex justify-between p-3 '>
            <button onClick={handleEditMovie} className='bg-green-600 pr-10 pl-10 pt-3 pb-3 rounded-2xl hover:bg-green-800 hover:text-gray-50'>edit</button>
            <button onClick={()=>deleteMovie(data.id)} className='bg-red-600 pr-10 pl-10 pt-3 pb-3 rounded-2xl hover:bg-red-800 hover:text-gray-50'>delete</button>
        </div>
        <Edit   clossingDialoe={closeDialoe} selectedMovies={selectedMovies} dialogRefrence={dialogRef}/>
    </div>
  )
}
export default MovieCard
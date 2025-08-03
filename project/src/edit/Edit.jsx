import React from 'react'
import { useUpdateMovieMutation } from '../feature/api/ApiSlice';

export const Edit = ({clossingDialoe,dialogRefrence,selectedMovies}) => {
    const [title, setTitle] = React.useState(selectedMovies.title);
    const [date, setDate] = React.useState(selectedMovies.date);
    const [thumbnail, setThumbnail] = React.useState(selectedMovies.thumbnail);
    const [description, setDescription] = React.useState(selectedMovies.description);
    const [useEdit]=useUpdateMovieMutation()
    // console.log(useEdit)
    const handleUpdateMovie= async(e)=>{
        e.preventDefault();
        try {
          const updatedData={title,date,thumbnail,description, id:selectedMovies.id}
          
          await useEdit(updatedData)
           console.log("Movie updated", updatedData);
           clossingDialoe()
          
        } catch (error) {
          alert(`${error} occured`)
        }

    }
  return (
    <dialog ref={dialogRefrence} className='bg-gray-800 p-4 ml-7 mt-5'>
           <form onSubmit={handleUpdateMovie} className='bg-gray-500 flex  p-2 flex-col items-start justify-between h-[400px]'>
        <div className="bg-blue-200 p-2  rounded-b-md w-full flex ">
          <label htmlFor="title">Title:</label>
          <input
          className='bg-white text-black  m-2 rounded-b-md w-full rounded'
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="bg-blue-200 rounded-b-md w-full flex">
          <label htmlFor="year">Year:</label>
          <input
          className='bg-white text-black  m-2 rounded-b-md w-full rounded'
            type="date"
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div className="bg-blue-200 rounded-b-md w-full flex">
          <label htmlFor="thumbnail">Image URL:</label>
          <input
            type="text"
            className='bg-white text-black  m-2 rounded-b-md w-full rounded'
            id="thumbnail"
            value={thumbnail}
            onChange={(e) => setThumbnail(e.target.value)}
          />
        </div>

        <div className="bg-blue-200 rounded-b-md w-full flex ">
          <label htmlFor="description">Description:</label>
          <textarea
          className='bg-white text-black  m-2 rounded-b-md w-full rounded'
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
        </div>
        <div className='flex gap-10'>
        <button type="submit" className='bg-green-500 pr-10 pt-4 pb-4 pl-10 rounded'>Save</button>
        <button type='button' className='bg-red-500 pr-10 pt-4 pb-4 pl-10 rounded' onClick={()=>clossingDialoe()}>cancel</button>

        </div>
      </form>
    </dialog>
  )
}

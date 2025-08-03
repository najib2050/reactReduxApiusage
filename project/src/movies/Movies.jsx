import React from 'react'
import MovieCard from './MovieCard'
import {useAddMovieMutation,useDeleteMovieMutation,useGetMoviesQuery } from '../feature/api/ApiSlice';
import { useForm } from "react-hook-form"
const Movies = () => {
  const { data: movies = [], error, isLoading } = useGetMoviesQuery({});
  const [addMovie, { isSuccess}] = useAddMovieMutation();
  const [deleteMovie]=useDeleteMovieMutation()
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()
  
  const onSubmit = (data) =>{
  
    // const selectedFile=data.thumbnail[0].name
    // addMovie({...data,thumbnail:selectedFile})
    // console.log({...data, thumbnail: selectedFile });
    addMovie(data)
  }


  return (
    < div className='flex flex-col items-center justify-center gap-4'>
      <div className='bg-white max-w-[500px] max-h-[500px]'>
        <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col items-center gap-2 p-4 shadow-2xs'>

      
          <input type='text' name='title' {...register("title", { required: true })} placeholder='title...' className='border-2  rounded-2xl p-2 w-[100%] hover:not-focus:bg-indigo-400  text-center placeholder:text-gray-500 placeholder:italic'/>
          <input type='text' name='description' {...register("description", { required: true })} placeholder='description ...' className='border-2  rounded-2xl p-2 w-[100%] hover:not-focus:bg-indigo-400  text-center placeholder:text-gray-500 placeholder:italic' />
          {/* <input type='file' name='thumbnail' onChange={()=>handleChenge()}{...register("thumbnail", { required: true })} placeholder='thummnail....' className='border-2  rounded-2xl p-2 w-[100%] hover:not-focus:bg-indigo-400  text-center placeholder:text-gray-500 placeholder:italic' /> */}
          <input type='text' name='thumbnail' onChange={()=>handleChenge()}{...register("thumbnail", { required: true })} placeholder='thummnail....' className='border-2  rounded-2xl p-2 w-[100%] hover:not-focus:bg-indigo-400  text-center placeholder:text-gray-500 placeholder:italic' />
          
          <input type='date' name='date' {...register("date", { required: true })} placeholder='date ....' className='border-2  rounded-2xl p-2 w-[100%] hover:not-focus:bg-indigo-400  text-center placeholder:text-gray-500 placeholder:italic' />

          {errors.exampleRequired && <span className='text-red-500 italic'>This field is required</span>}
           {isSuccess && <p>Movie added!</p>}
           {error && <p>Error adding movie.</p>}
          <input type="submit" class="bg-indigo-600 hover:not-focus:bg-indigo-700 pl-[2rem] pr-[2rem] p-3 rounded-3xl text-white"/>
         
        </form>
      </div>

      <div className='flex flex-wrap justify-center'>

        {movies.length === 0 ? <h1>no data found</h1> : movies.map((data, index) => {

          return <MovieCard data={data} key={data.id} deleteMovie={deleteMovie}/>
        })}
      </div>

    </div>
  )
}

export default Movies
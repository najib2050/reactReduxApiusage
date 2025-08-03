
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'


export const movieApiSlice=createApi({
    reducePath:"movieApi",
    baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:8080/' }),

    endpoints:(build)=>{
        return {
            getMovies:build.query({
                query:()=>"/movies"
            }),
            addMovie:build.mutation({
                query:(data)=>({
                    url:"/movies",
                    method:"POST",
                    body:data
                })
            }),
            updateMovie:build.mutation({
                query:(data)=>{
                    const {id, ...body}=data;
                    console.log("movie id",id )
                    return {
                        url:`/movies/${id}`,
                        method:"PUT",
                        body:data
                    }

                }
            }),
            deleteMovie:build.mutation({
                query:(id)=>{
                    return {
                        url:`/movies/${id}`,
                        method:"DELETE",
                        // body:id
                    }
                }
            })
        }
    }
})
export const {useGetMoviesQuery,useAddMovieMutation,useUpdateMovieMutation, useDeleteMovieMutation}=movieApiSlice
import React from 'react'
import {Link} from 'react-router-dom'
import appwriteServices from '../appwrite/config'

function Postcard( {
    $id, title, featuredImage}) {
  return (
    <Link to = {`/post/{${$id}}`}>
        <div>
            <div
            className='w-full justify-center mb-4'
            >
                    <img src={appwriteServices.previewfile(featuredImage)} alt={title} className='rounded-xl'/>
            </div>
            <h2 className='text-xl font-bold'>{title}</h2>
        </div>
    </Link>
  )
}

export default Postcard

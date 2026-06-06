import React from 'react'
import { FaFacebook } from "react-icons/fa";
import { PiYoutubeLogoFill } from "react-icons/pi";

import { FaLinkedin } from "react-icons/fa";

import { FaTwitter } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { FiShare2 } from "react-icons/fi";
import { FiMessageCircle } from "react-icons/fi";
import Button from './Button';

const UserCard = ({imgUrl,role,title,likeCount}) => {
  return (
    <div className='w-[20rem] h-[30rem]  rounded-xl overflow-hidden shadow-lg'>

      <div className='relative w-full h-[10rem] bg-blue-400'>
        
      
        <img  
          className="absolute top-[5rem] left-1/2 -translate-x-1/2 w-28 h-28 object-cover rounded-full border-4 border-white bg-white shadow-md" 
          src={imgUrl} 
          alt="User Profile" 
        />
        
      </div>

       <div className='flex flex-col items-center pt-10'>
        <h1>{title}</h1>
        <p>{role}</p>
        <div className='flex gap-4 pt-2'>
<FaFacebook className='bg-blue-400 p-2 text-white text-4xl rounded-full' />
<PiYoutubeLogoFill className='bg-red-400 p-2 text-white text-4xl rounded-full'/>
<FaTwitter  className='bg-blue-400 p-2 text-white text-4xl rounded-full' />
<FaLinkedin className='bg-blue-400 p-2 text-white text-4xl rounded-full' />

        </div>
       <div className='flex gap-6  pt-6'>
         <Button text= "Subscribe"/>
         <Button text= "Message"/>
       </div>
       <div className='flex gap-4 pt-5'>
        <div className='flex items-center gap-1'>
<FaRegHeart />
<span>{likeCount}</span>
        </div>
           <div className='flex items-center gap-1'>
<FiMessageCircle />
<span>20k</span>
        </div>
           <div className='flex items-center gap-1'>
<FiShare2 />
<span>12.6k</span>
        </div>
       </div>
       </div>
    </div>
  )
}

export default UserCard
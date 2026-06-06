import { useState } from 'react'
import UserCard from './components/UserCard'
import user from './components/user.json'


function App() {


  return (
    <div className="min-h-screen bg-gray-50 p-8 flex flex-wrap justify-center gap-6"> 
    {user.map(function (obj) {
      return(

        <UserCard
        key={obj.id}
         title={obj.title}
        role={obj.role}
        likeCount={obj.likeCount}
        imgUrl={obj.imgUrl}
        /> 
      )
    })}
      
    
     
    
    </div>
  )
}

export default App

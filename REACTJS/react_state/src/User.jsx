import React, { useState } from 'react'

const User = () => {
  let users = ["Sample User","Sample User Two","Adithya","Sample User Three"];
  let [user, changeUser] = useState(users);

  return (
    <div>
      {
        user.map((u, index) => (
            

                <h2 key={index}>{u}</h2>
        ))
      }

      
    </div>

    
  )
}

export default User
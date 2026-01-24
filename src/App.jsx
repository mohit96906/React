import React, { useState } from 'react'

  const App = () => {

   const[name ,setName] = useState("");
  return (
    <>
        <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
       <h1> Hello{name}</h1>
    </>
  )
}

export default App;
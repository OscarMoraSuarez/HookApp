import React from 'react'

export const Inmutabilidad = () => {
  const[count, setCount] = React.useState(0);

  // No asigne estado a nuevas variables (que no usen el hook useState)
  let newCount = count;
  // No mutes directamente el estado
  const increment=()=>{

    newCount=newCount+=1

  }
  const countPlusOne = count + 1;

  return (
    <>
      <h1>Count: {count}</h1>
      <h1>NewCount{newCount}</h1>
      <h1>countPlusOne{countPlusOne}</h1>
      <hr />
      <button
       className='btn btn-outline-success'
       onClick={()=>increment()}
      >
        +
      </button>
    </>
  );
}

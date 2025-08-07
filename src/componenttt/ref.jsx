import React, { useRef,useEffect } from 'react';

function FocusInput() {
  const inputRef = useRef(null); // Step 1

  const handleClick = () => {
    inputRef.current.focus();   // Step 2
    
  }


 
  return (
    <div>
      <input ref={inputRef} type="text" placeholder="Click to focus"  style={{backgroundColor:'white'}} />
      <br /><br />
      <button onClick={handleClick} style={{backgroundColor:'white'}} >Focus Input</button>
    </div>
  );
}

export default FocusInput;

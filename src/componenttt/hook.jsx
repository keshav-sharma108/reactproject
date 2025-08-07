import react,{ useState,useEffect } from "react";
import './prop.css';

function Counter(){
 const [ count,Setcount ] =useState(0);
   useEffect(() => {
    console.log('Component rendered or updated!');
  },[count]);
const increment =()=>{
    Setcount(count + 1);
};
const decrement =()=>{
    Setcount(count - 1);
};

    return(

        <> <div className="ddv">
        <p className="pp">  number {count}</p>
        <button onClick={increment} className="inc">+</button>
          <button onClick={decrement} className="inc">-</button> </div>
        </>
    )
}
export default Counter;
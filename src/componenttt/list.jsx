import './prop.css';

function Inputc(props) {
const{img,name,price}=props;
    
    return ( <>
<div className='con'>
<img src={img}  className='imgg'/>
<span className='nam'> NAME:{name}</span>
<span className='price'>PRICE: {price}</span>
</div>
    <hr className='hhr'></hr>
          </>
    );
}

export default Inputc;

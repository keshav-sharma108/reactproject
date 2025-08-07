import myimg from './assets/images.png';
import './componentt.css'

function Login() {
 

  return ( 
    <> <div className='main'>
      <div>
       <h1 className="kesh">THIS IS LOGIN PAGE</h1>
    
      </div>
      <div className='kk'>
        <h1 className='lo'> LOGIN PAGE</h1>
        <div className='form'> <div className='pos1'>
        <label>NAME</label> <input type='text' className='in1'></input> <br></br></div>
         <div className='pos2'>  <label>EMAIL</label> <input type='text' className='in2'></input><br></br> </div>
           <div className='pos2'>    <label className='pass'>Passward</label> <input type='passward' className='in3'></input> </div>
                </div>
                <button className='sub'> SUBMIT</button> <button className='sub'> SIGN IN </button>
                 </div>  <div>  <img src={myimg} alt="login visual" className='iim' /> 

                 
 </div>
</div> 
    </>
  )
}

export default Login;
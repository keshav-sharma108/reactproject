import './dash.css'
import imgg from '../assets/my.jpg';
import { BiSolidDashboard } from 'react-icons/bi';
import { FaUser } from 'react-icons/fa';
import { MdOutlinePlaylistPlay } from 'react-icons/md';
import { MdAudiotrack } from 'react-icons/md';
import { PiMusicNoteSimpleBold } from 'react-icons/pi';
import { AiFillEdit } from 'react-icons/ai';
import { AiOutlineDelete } from 'react-icons/ai';
function Dash(){

return(
    <>  
    <p className='d'> user management</p>
    <div className='d1'> 

<h5 className='d2'> MIND MOTION</h5>
<div className='d3'>  <a className='d4'> <BiSolidDashboard class="ii" />DASHBOARD </a></div>
<div className='dd1'>  <a className='d4'> <FaUser class="ii" />User Management </a></div>
<div className='dd2'>  <a className='d4'> <MdOutlinePlaylistPlay class="ii" />Playlist Management  </a></div>
<div className='dd3'>  <a className='d4'> <MdAudiotrack class="ii" />Audio Management </a></div>
<div className='dd4'>  <a className='d4'> <PiMusicNoteSimpleBold  class="ii"/>Support Tickets </a></div>

    </div>


    
       <div className='r1'>  
<div className='r2'> 
    <span className='r3'> User Management</span>
    <span className='r4'> Manage registered usres view activity and update account status</span>
    
</div>
<input type='search' placeholder='search by name ,email.plan' className='r6' />
<button className='r7'>+Add User </button>
<div className='us1'> 
    <div className='uss'> 
        <span className='us2'> Username</span>
           <span className='us3'> Email</span>
              <span className='us4'> Plan</span>
                 <span className='us5'> Prefrences</span>
                    <span className='us6'> Action</span>
    </div>
    <hr />
    <div className='prr'> 
        <span className='pr'> lorem ipsum</span>
 <span className='pr1'> lorem@mail.com</span>
  <span className='pr2'> <button className='btn'> primimum</button></span>
   <span className='pr3'> deep sleep ,zen forest ,white</span>
     <AiFillEdit className='ed' /> <AiOutlineDelete  className='de'/>


    </div>
<hr />
    <div className='prr'> 
        <span className='pr'> lorem ipsum</span>
 <span className='pr1'> lorem@mail.com</span>
  <span className='pr2'> <button className='btn'> primimum</button></span>
   <span className='pr3'> deep sleep ,zen forest ,white</span>
    <AiFillEdit className='ed' /> <AiOutlineDelete  className='de'/>


    </div>
<hr />
    <div className='prr'> 
        <span className='pr'> lorem ipsum</span>
 <span className='pr1'> lorem@mail.com</span>
  <span className='pr2'> <button className='btn'> primimum</button></span>
   <span className='pr3'> deep sleep ,zen forest ,white</span>
    <AiFillEdit className='ed' /> <AiOutlineDelete  className='de'/>


    </div>
<hr />
    <div className='prr'> 
        <span className='pr'> lorem ipsum</span>
 <span className='pr1'> lorem@mail.com</span>
  <span className='pr2'> <button className='btn' id="ik">  freemimum</button></span>
   <span className='pr3'> deep sleep ,zen forest ,white</span>
     <AiFillEdit className='ed' /> <AiOutlineDelete  className='de'/>


    </div>
<hr />
    <div className='prr'> 
        <span className='pr'> lorem ipsum</span>
 <span className='pr1'> lorem@mail.com</span>
  <span className='pr2'> <button className='btn' id="ik">  freemimum</button></span>
   <span className='pr3'> deep sleep ,zen forest ,white</span>
     <AiFillEdit className='ed' /> <AiOutlineDelete  className='de'/> </div>
<hr />
    <div className='prr'> 
        <span className='pr'> lorem ipsum</span>
 <span className='pr1'> lorem@mail.com</span>
  <span className='pr2'> <button className='btn' id="ik">  freemimum</button></span>
   <span className='pr3'> deep sleep ,zen forest ,white</span>
     <AiFillEdit className='ed' /> <AiOutlineDelete  className='de'/>


    </div>
<hr />
    <div className='prr'> 
        <span className='pr'> lorem ipsum</span>
 <span className='pr1'> lorem@mail.com</span>
  <span className='pr2'> <button className='btn' id="ik"> freemimum</button></span>
   <span className='pr3'> deep sleep ,zen forest ,white</span>
    <AiFillEdit className='ed' /> <AiOutlineDelete  className='de'/>


    </div>
<hr />



</div>
    </div>
    
    
    
    
    
    </>
) }
export default Dash;
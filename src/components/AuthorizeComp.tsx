import { useState } from "react";
import logo from './logo.jpg'
import './AuthorizeComp.css'
import { useNavigate } from 'react-router-dom';


function AuthorizeComp() {
  const navigate = useNavigate();

 const [username,setUsername] = useState(`urname`);
 const [password,setPassword] = useState('');

  const LogInFn = () => {
    if(!username || !password)
      {
        alert('No psw or name');
      }

    if(username=='1'&& password=='1'){
      navigate('/main');
    }
  }
  return (
    <>
    <div className="auth-menu">
    <img src={logo} className="logo-img"/>
     <span className='welcome-text'>Sign in to <b>Hunder</b> </span>

   <div className="auth-label-input">
   <label htmlFor="username">Username or email address</label>
<input className="auth-input"
    placeholder="Name"
    id="username"
    onChange={(e)=>{setUsername(e.target.value)}}
    />
   </div>


   <div className="auth-label-input">
   <div className="label-a-div">
   <label htmlFor="passw">Password</label>
   </div>
<input className="auth-input"
    placeholder="Password"
    id="passw"
    onChange={(e)=>{setPassword(e.target.value)}}
    />
   </div>
 
      <button className="auth-btn" onClick={LogInFn}>Sign in</button>
      <span className="hr-or">
      <hr/>or<hr/>
</span>

<button className="auth-btn">Continie with google</button>
<button className="auth-btn">Continie with VK</button>

    </div>
    
    </>
  ) 
}

export default AuthorizeComp;

import React,{useState} from 'react';
import{BrowserRouter,Routes,Route,Link,useNavigate} from 'react-router-dom';
function Home(){
  return(
  <div>
    <h2>Home Page</h2>
    <p>Welcome to React Routing Experiment!</p>
  </div>
  );
}
function Profile({username}){
  return(
  <div>
    <h2>Student Profile</h2>
    {username?<p>Welcome back,{username}</p>:<p>Please Login to view your Profile</p>}
  </div>
  );
}
function Login({setUsername}){
  const navigate=useNavigate();
  const handleLogin=()=>{
    setUsername('Manas');
    navigate('/profile');
  };
  return(
    <div>
      <h2>Login Page</h2>
      <button onClick={handleLogin} style={{padding:'8px 15px',cursor:'pointer'}}>
        Login
      </button>
    </div>
  );
}
function App(){
  const[username,setUsername]=useState('');
  return(
    <BrowserRouter>
    <nav style={{padding:'20px',backgroundColor:'#e3f2fd',marginBottom:'20px'}}>
      <Link to='/' style={{padding:'15px',textDecoration:'none'}}>Home</Link>
      <Link to='/profile' style={{marginRight:'15px',textDecoration:'none'}}>Profile</Link>
      <Link to='/login' style={{textDecoration:'None'}}>Login</Link>
    </nav>
    <div style={{padding:'20px',border:'2px #ccc',borderRadius:'8px'}}>
      <Routes>
        <Route path='/'element={<Home />}/>
        <Route path='/profile'element={<Profile username={username}/>}/>
        <Route path='/login'element={<Login setUsername={setUsername}/>}/>
      </Routes>
    </div>
    </BrowserRouter>
  );
}
export default App;

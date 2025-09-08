import React, { useState } from 'react'
import InputField from '../components/InputField'
import ButtonCmp from '../components/ButtonCmp'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from './firebase'
import { useNavigate, Link } from 'react-router-dom'

const Login = () => {

    const [email, setEmail] = useState("")
    const [password, setPassword] =useState("")
    const navigate = useNavigate()

    const signIn = async () => {
        try {
            const response = await signInWithEmailAndPassword(auth, email, password);
            localStorage.setItem("uid",response.user.uid);
            navigate("/dashbord");
        } catch (error) {
            console.log(error.message)
        }
    }

  return (
    <>
        <h1 style={{textAlign:"center"}}>Login Here!</h1>
        <InputField placeholder="Enter your email" value={email} onChange={(e) => {
            setEmail(e.target.value)
        } }/>
        <InputField type='password' placeholder="Enter your password" value={password} onChange={(e) => {
            setPassword(e.target.value)
        }}/>
        <p>Create Account? <Link to={"/SignUp"}>SignUp</Link></p>
        <ButtonCmp onClick={signIn} title="Login"/>
    </>
  )
}

export default Login
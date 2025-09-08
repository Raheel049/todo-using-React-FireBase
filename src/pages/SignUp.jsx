import React, { useState } from 'react'
import InputField from '../components/InputField'
import ButtonCmp from '../components/ButtonCmp'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { auth } from './firebase'
import { Link, useNavigate } from 'react-router-dom'

function SignUp() {

    let [email, setEmail] = useState("")
    let [password, setPassword] = useState("")
    const navigate = useNavigate()

    const signUp = async() => {
        try {
            await createUserWithEmailAndPassword(auth, email, password);
            navigate("/");
           

            
        } catch (error) {
            alert("error",error.massage)
        }
    }

  return (
    <>
        <h1>SginUp Here!</h1>
        <div>
            <InputField placeholder="Enter your name" value={email} onChange={(e) => {
                setEmail(e.target.value)
                // console.log(e.target.value)
            }}/>
            <br></br><br></br>
            <InputField type="password" placeholder="Enter Your Password" value={password} onChange={(e) => {
                setPassword(e.target.value)
            }} />
            <br></br><br></br>
            <p>Login here! <Link to={"/"}>Login</Link></p>
            <ButtonCmp onClick={signUp} title="SignUp" />
        </div>
    </>
  )
}

export default SignUp
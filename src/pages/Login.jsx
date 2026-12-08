
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth'
import { useNavigate } from 'react-router'
import { auth } from '../firebase'
import React from 'react'
import { saveUser } from '../api'

const provider = new GoogleAuthProvider()

export const Login = () => {
    const navigate = useNavigate()

    const handleLogin = async () => {
        try {
            const result = await signInWithPopup(auth, provider)
            const succes = await saveUser(result.user)
            if(succes) navigate('/')
                else console.log('Nem sikerült a mentés a users-be');
                

        } catch (error) {
            console.log("Bejelentkezési hiba:", error)
        }
    }

    return (
        <div className='p-4 text-center'>
            <button className='btn btn-accent' onClick={handleLogin}>
                Bejelentkezés Google fiókkal
            </button>
        </div>
    )
}

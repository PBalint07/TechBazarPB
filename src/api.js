/*import { collection, getDocs } from "firebase/firestore"
import { db } from "./firebase"

export const getCategories=async ()=>{
    try {
        const result=await getDocs(collection(db,"categories"))
        if(!result.empty){
            const categList=result.docs.map(doc=>({id:doc.id, ...doc.data()}))
            return categList
    }
    } catch (error) {
        console.log(error.code);
        console.log(error.message);
        
        
        
    }
}*/


import { collection, doc, getDoc, getDocs, serverTimestamp, setDoc } from 'firebase/firestore'
import { db } from './firebase'

export const getCategories = async () => {
    const snapshot = await getDocs(collection(db, 'categories'))

    const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    }))

    console.log('Firebase dokumentumok:', data)

    return data
}

export const saveUser = async (user) => {
    try {
        const userRef = doc(db, "users", user.uid)
        const userDoc = await getDoc(userRef)
        if (!userDoc.exists()) {
            await setDoc(doc(db, "users", user.uid), {
                name: user.displayName,
                email: user.email,
                role: "user",
                createdAt:serverTimestamp()
            });
            
        }
        return true
    } catch (error) {
        console.log(error.message);


    }
}

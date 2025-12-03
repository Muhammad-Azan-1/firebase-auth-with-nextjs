"use client"

import { auth, db } from '@/lib/firebase'
import { userSignUp, LoginUser } from '@/types'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile ,signOut  } from 'firebase/auth'
import { collection, addDoc } from "firebase/firestore"
import { AppDispatch } from '../store/store'
import { LOGIN_START, LOGIN_SUCCESS, LOGIN_FAILURE, LOGOUT } from '../reducers/authReducer'




//? --- SIGN UP ---

const SignUpUser = (user: userSignUp) => {

    return async (dispatch: AppDispatch) => {

        console.log(user, "user recieved ")
        //* login started
        dispatch(LOGIN_START())

        try {

            const createUser = await createUserWithEmailAndPassword(auth, user?.email, user?.password)
            console.log(createUser, "User added to firebase authentication")
            console.log(auth.currentUser, "User added to firebase authentication 22")

            // Update the display name in Firebase Auth
            //* auth.currentUser is use to get the current user who signup
            //* updateProfile is use to update the displayname and photoURL of the user in firebase authentication
            if (auth.currentUser && user.name) {
                await updateProfile(auth.currentUser, { displayName: user.name  });
            }user.name

            //* Note: Creating new user in DB...!
            const newUser = {
                name: user?.name,
                email: user?.email,
                password: user?.password,
                uid: createUser?.user?.uid,
                createdAt: new Date().toISOString()
            }

            //* Note: Saving data in DB...!
            let firebaseDocRef = await addDoc(collection(db, "Users"), newUser) // adding a section of name "Users" in db where we are adding user
            console.log("Saved data in DB: ", firebaseDocRef);


            //* login successfull
            dispatch(LOGIN_SUCCESS({
                name: user?.name,
                uid: createUser?.user?.uid,
                email: user?.email,
            }))

        } catch (err: any) {

            console.log("Signup Error:", err?.message)
            dispatch(LOGIN_FAILURE(err?.message))

        }

    }
}




//? --- LOG IN ---

const loginUser = (user: LoginUser) => {

    return async (dispatch: AppDispatch) => {

        console.log(user, "user recieved ")
        //* login started
        dispatch(LOGIN_START())

        try {
            let loginUser = await signInWithEmailAndPassword(auth, user?.email, user?.password)
            console.log(loginUser, "User logged in")

            //* login successfull
            dispatch(LOGIN_SUCCESS({
                name: loginUser.user?.displayName,
                uid: loginUser?.user?.uid,
                email: user?.email,
            }))

        }

        catch (err: any) {
            console.log("logn error", err?.message)
            dispatch(LOGIN_FAILURE(err?.message))
        }

    }
}



export { SignUpUser, loginUser }






// // Update the display name in Firebase Auth
//             if (auth.currentUser && user.name) {
//                 await updateProfile(auth.currentUser, { displayName: user.name });
//             }
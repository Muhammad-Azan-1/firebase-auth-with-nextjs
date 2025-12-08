import { auth, db } from '@/lib/firebase'
import { userSignUp, LoginUser } from '@/types'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile, signOut, sendEmailVerification } from 'firebase/auth'
import { collection, addDoc } from "firebase/firestore"
import { AppDispatch } from '../store/store'
import { LOGIN_START, LOGIN_SUCCESS, LOGIN_FAILURE, LOGOUT, EMAIL_VERIFICATION_SENT } from '../reducers/authReducer'



//? --- SIGN UP ---

const SignUpUser = (user: userSignUp, redirect: string) => {

    return async (dispatch: AppDispatch) => {

        console.log(user, "user recieved ")
        //* login started

        try {

            dispatch(LOGIN_START())

            const createUser = await createUserWithEmailAndPassword(auth, user?.email, user?.password)
            console.log(createUser, "User added to firebase authentication")
            console.log(createUser.user, "User added to firebase authentication 2")


            // Update the display name in Firebase Auth
            //* auth.currentUser is use to get the current user who signup
            //* updateProfile is use to update the displayname and photoURL of the user in firebase authentication
            if (auth.currentUser && user.name) {
                await updateProfile(auth.currentUser, { displayName: user.name });
            }


            //* Email verifcation
            if (createUser.user) {
                await EmailVerification(createUser.user, redirect)
                console.log("Verification email sent to:", user.email);
            }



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



            //* onAuthChange funciton was running on signup which causes user to loggedIn as they singup but we do not want thag
            //* thats as user signup we signout the user so that onAuthChange function does not run on signup

            //* Note: Logging out user (firebase state updated)
            await signOut(auth)

            //* Dispatch email verification sent - this will show "verify your email" message
            dispatch(EMAIL_VERIFICATION_SENT())


        } catch (err: any) {

            console.log("Signup Error:", err?.message)
            dispatch(LOGIN_FAILURE(err?.message))

        }

    }

}


//? Email verfication

async function EmailVerification(user: any, redirect: string) {
    try {

        const url = redirect !== "/"
            ? `http://localhost:3000/Login?redirect=${encodeURIComponent(redirect)}`
            : "http://localhost:3000/Login"
        // Optional: Configure where the user goes after clicking the link
        const actionCodeSettings = {
            url: url, // Redirects here after verification
            handleCodeInApp: true
        }
        await sendEmailVerification(user, actionCodeSettings)
        console.log("Email sent!");
    } catch (err: any) {
        console.log("EmailVerification Error:", err?.message)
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







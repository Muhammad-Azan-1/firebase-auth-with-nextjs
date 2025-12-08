"use client";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { onAuthStateChanged} from "firebase/auth";
import { auth } from "@/lib/firebase";
import { LOGIN_SUCCESS, LOGOUT } from "@/redux/reducers/authReducer";
import { setCookie, deleteCookie } from "cookies-next";

// this is the auth provider which provides the authentication to the pages which required it
const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  console.log("auth provider rendered")
  const dispatch = useDispatch();

  useEffect(() => {

    // when ever Auth changed either user login or signup this onAuthChange method will always run
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      console.log("on Auth change function is running")
      console.log( "current user from AuthProvider change componnet" ,user)
      console.log('user email is verified' , user?.emailVerified)

      if (user) {

        if(user?.emailVerified){

                  // 1. User is logged in: Sync Redux
        dispatch(
          LOGIN_SUCCESS({
            uid: user.uid,
            email: user.email,
            displayName: user.displayName,
          })
        );

        // 2. Set Cookie for Middleware (expires in 7 days)
        // We set a simple flag. Security is handled by Firebase Client SDK.
        setCookie("token", user.refreshToken, { maxAge: (60 * 60 )/2 }); // set token for only half hour
          
        }else{
           deleteCookie("token");

        }

      } else {
        // 1. User is logged out: Clear Redux
        dispatch(LOGOUT());

        // 2. Remove Cookie
        deleteCookie("token");
      }
    });

    return () => unsubscribe();
  }, [dispatch]);

  return <>{children}</>;
};

export default AuthProvider;
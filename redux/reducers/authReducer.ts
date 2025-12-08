import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    user: null,
    loading: false,
    error: null,
    emailSent: false  // Track if verification email has been sent
}


let authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {

        LOGIN_START: (state) => { // bcz we are not accepting any action in this case
            console.log("login started")
            state.loading = true
            state.error = null;
        },

        LOGIN_SUCCESS: (state, action) => {
            console.log("login success", action.payload)
            state.loading = false
            state.user = action.payload
            state.error = null
            state.emailSent = false  // Reset signup state when user logs in
        },

        LOGIN_FAILURE: (state, action) => {
            console.log("login failure")
            state.loading = false
            state.error = action.payload
        },

        LOGOUT: (state) => {
            console.log("logout")
            state.user = null
            state.loading = false
            state.error = null
            state.emailSent = false
        },

        EMAIL_VERIFICATION_SENT: (state) => {
            console.log("Email verification sent")
            state.loading = false
            state.emailSent = true
        },

        RESET_EMAIL_SENT: (state) => {
            state.emailSent = false
        },

    }
})


export default authSlice.reducer
export const { LOGIN_START, LOGIN_SUCCESS, LOGIN_FAILURE, LOGOUT, EMAIL_VERIFICATION_SENT, RESET_EMAIL_SENT } = authSlice.actions
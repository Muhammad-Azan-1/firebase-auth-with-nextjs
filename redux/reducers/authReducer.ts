import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    user: null,
    loading: false,
    error: null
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
            console.log("login success" , action.payload)
            state.loading = false
            state.user = action.payload
            state.error = null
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
        },

    }
})


export default authSlice.reducer
export const {LOGIN_START,LOGIN_SUCCESS, LOGIN_FAILURE, LOGOUT } = authSlice.actions
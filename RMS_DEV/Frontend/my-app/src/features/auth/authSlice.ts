import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface AuthState{
    userName: string;
    password: string;
    isLoggedIn: boolean;
}

const initialState: AuthState = {
    userName: "",
    password: "",
    isLoggedIn: false,
}

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers:{
        setCredentails: (state,action: PayloadAction<{userName: string; password: string}>)=>{
            state.userName = action.payload.userName;
            state.password = action.payload.password;
        },
        clearCredentials: (state) =>{
            state.userName = "";
            state.password = "";
            state.isLoggedIn = false;
        },
    }
})

export const {setCredentails, clearCredentials} = authSlice.actions;
export default authSlice.reducer;
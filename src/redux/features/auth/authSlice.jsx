import { createSlice } from "@reduxjs/toolkit";

// Mengambil session dari localStorage
const getInitialAuthState = () => {
    try {
        const userSession = localStorage.getItem("userLoggedIn");
        const token = localStorage.getItem("accessToken");

        const user = userSession
            ? JSON.parse(userSession)
            : null;

        const isValidUser =
            user &&
            typeof user === "object" &&
            user.user_id;

        return {
            user: isValidUser && token ? user : null,
            isAuthenticated: Boolean(isValidUser && token),
        };
    } catch {
        return {
            user: null,
            isAuthenticated: false,
        };
    }
};

const authSlice = createSlice({
    name: "auth",

    initialState: getInitialAuthState(),

    reducers: {
        setCredentials: (state, action) => {
            state.user = action.payload;
            state.isAuthenticated = true;
        },

        updateUser: (state, action) => {
            state.user = {
                ...state.user,
                ...action.payload,
            };
        },

        logout: (state) => {
            state.user = null;
            state.isAuthenticated = false;
        },
    },
});

export const {
    setCredentials,
    updateUser,
    logout,
} = authSlice.actions;

export default authSlice.reducer;
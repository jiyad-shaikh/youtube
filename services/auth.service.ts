
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithPopup,
    signOut,
    updateProfile,
} from "firebase/auth";

import { auth } from "../config/firebase";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";

// Register user with email and password
export const registerUser = async (
    fullName: string,
    email: string,
    password: string
) => {
    const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
    );

    await updateProfile(userCredential.user, {
        displayName: fullName,
    });

    return userCredential.user;
};

// Login user with email and password
export const loginUser = async (
    email: string,
    password: string
) => {
    const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
    );

    return userCredential.user;
};

// Login with Google
const googleProvider = new GoogleAuthProvider();

export const googleLogin = async () => {
    const userCredential = await signInWithPopup(
        auth,
        googleProvider
    );

    return userCredential.user;
};

// Logout user
export const logoutUser = async () => {
    await signOut(auth);
};

// Synchronize Firebase user with MongoDB
export const syncUserWithBackend = async (
    fullName?: string,
    username?: string
) => {
    const currentUser = auth.currentUser;

    if (!currentUser) {
        throw new Error("No authenticated Firebase user found");
    }

    // Get Firebase ID token
    const idToken = await currentUser.getIdToken();

    const response = await fetch(`${API_URL}/auth/sync`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
            fullName,
            username,
        }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "User synchronization failed");
    }

    return data.user;
};

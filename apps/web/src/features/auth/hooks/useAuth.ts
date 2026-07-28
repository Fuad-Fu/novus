import { useNavigate } from "react-router";
import { authService } from "../services";

export function useAuth() {
    const navigate = useNavigate();

    async function signIn(email: string, password: string) {
        await authService.signIn(email, password);
    }

    async function signUp(
        fullName: string,
        email: string,
        password: string,
    ) {
        return authService.signUp(email, password, fullName);
    }

    async function signOut() {
        await authService.signOut();
    }

    async function resetPassword(email: string) {
        await authService.resetPassword(email);
    }

    const updatePassword = async (password: string) => {
        await authService.updatePassword(password);
    };

    return {
        signIn,
        signUp,
        signOut,
        resetPassword,
        updatePassword,
    };
}
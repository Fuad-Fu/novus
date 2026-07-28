import { useNavigate } from "react-router";
import { authService } from "../services";

export function useAuth() {
    const navigate = useNavigate();

    async function signIn(email: string, password: string) {
        await authService.signIn(email, password);

        navigate("/dashboard");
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

        navigate("/login");
    }

    return {
        signIn,
        signUp,
        signOut,
    };
}
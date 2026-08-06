import { useState } from "react";
import { useNavigate } from "react-router";
import { accountService } from "../services/account.service";

export function useDeleteAccount() {
    const [isDeleting, setIsDeleting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    const deleteAccount = async () => {
        setIsDeleting(true);
        setError(null);
        try {
            await accountService.deleteAccount();
            navigate("/login", { replace: true });
        } catch (err) {
            const message = err instanceof Error ? err.message : "An unexpected error occurred.";
            setError(message);
            throw err;
        } finally {
            setIsDeleting(false);
        }
    };

    return { deleteAccount, isDeleting, error };
}
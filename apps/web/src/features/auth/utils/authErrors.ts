export function getAuthErrorMessage(error: unknown): string {
    if (!(error instanceof Error)) {
        return "Something went wrong.";
    }

    switch (error.message) {
        case "Invalid login credentials":
            return "Incorrect email or password.";

        case "User already registered":
            return "An account with this email already exists.";

        case "Email not confirmed":
            return "Please verify your email before signing in.";

        default:
            return error.message;
    }
}
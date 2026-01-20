import { useState } from "react";
import { useRouter } from "next/router";
import { loginApi } from "@/api/dummyApi";
import { setUser, logout } from "@/store/authSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";

export function useAuth() {
    const dispatch = useAppDispatch();
    const router = useRouter();
    const auth = useAppSelector((s) => s.auth);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const login = async (username: string, password: string) => {
        setLoading(true);
        setError(null);

        try {
            const data = await loginApi(username, password);
            dispatch(setUser(data));
            router.push("/dashboard");
        } catch (e: any) {
            setError(e?.response?.data?.message || "Login failed");
        } finally {
            setLoading(false);
        }
    };

    const signOut = () => {
        dispatch(logout());
        router.push("/login");
    };

    return {
        ...auth,
        login,
        signOut,
        loading,
        error,
    };
}

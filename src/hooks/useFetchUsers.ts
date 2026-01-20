import { useEffect, useState } from "react";
import { fetchUsersApi } from "@/api/dummyApi";
import { setUsers } from "@/store/usersSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";

export function useFetchUsers() {
    const dispatch = useAppDispatch();
    const users = useAppSelector((s) => s.users.users);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchUsers = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await fetchUsersApi();
            dispatch(setUsers(data));
        } catch (e: any) {
            setError(e?.response?.data?.message || "Failed to load users");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (users.length === 0) fetchUsers();
    }, []);

    return { users, loading, error, refetch: fetchUsers };
}

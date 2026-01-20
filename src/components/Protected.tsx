import { useEffect } from "react";
import { useRouter } from "next/router";
import { useAppSelector } from "@/store/hooks";

export default function Protected({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const isAuth = useAppSelector((s) => s.auth.isAuth);

  useEffect(() => {
    if (!isAuth) router.replace("/login");
  }, [isAuth, router]);

  if (!isAuth) return null;
  return <>{children}</>;
}

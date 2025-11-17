import { useRouter } from "next/router";
import { useEffect } from "react";
import Cookies from "js-cookie";

export function useAuth() {
  const router = useRouter();

  useEffect(() => {
    const token = Cookies.get("token");
    if (!token) router.replace("/login");
  }, []);

  return {};
}

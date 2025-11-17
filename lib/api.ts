import Cookies from "js-cookie";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://iglekids-back.onrender.comgit ";

export async function api(path: string, options: any = {}) {
  const token = Cookies.get("token");

  const headers: any = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

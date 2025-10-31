export const saveToken = (token: string) => {
  const decoded = parseJwt(token);
  const expiresAt = decoded.exp * 1000; // JWT exp saniyə ilə olur
  localStorage.setItem("access_token", token);
  localStorage.setItem("expires_at", expiresAt.toString());
};

export const isTokenExpired = (): boolean => {
  const expiresAt = parseInt(localStorage.getItem("expires_at") || "0");
  return Date.now() > expiresAt;
};

export const logout = () => {
  localStorage.removeItem("access_token");
  localStorage.removeItem("expires_at");
  localStorage.removeItem("user")
};

// JWT decode helper
export const parseJwt = (token: string) => {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    return {};
  }
};
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useStateContext } from "./ContextProvider";

export default function GoogleSuccess() {
  const { setUser, setToken } = useStateContext();
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    const user = JSON.parse(params.get("user") || "{}");

    if (token && user) {
      setToken(token);
      setUser(user);
      localStorage.setItem("ACCESS_TOKEN", token);
      localStorage.setItem("USER", JSON.stringify(user));

      navigate(user.is_admin ? "/admin" : "/dashboard");
    } else {
      navigate("/login");
    }
  }, []);

  return <p>Logging in...</p>;
}

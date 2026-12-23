import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../Firebase/firebase";
import { useUser } from "../Context/UserContext";
import { FaKiwiBird, FaGoogle } from "react-icons/fa6";

export default function Register() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { loginUser } = useUser();
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const exists = users.some(
      (u) => u.email === email || u.username === username
    );

    if (exists) {
      alert("Bunday email yoki username allaqachon ro'yxatdan o'tgan!");
      return;
    }

    const newUser = { firstName, lastName, username, email, password };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    loginUser(newUser);
    navigate("/home");
  };

  const handleGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      const newUser = {
        firstName: user.displayName,
        lastName: "",
        username: user.email.split("@")[0],
        email: user.email,
        image: user.photoURL,
      };

      loginUser(newUser);
      navigate("/home");
    } catch (error) {
      console.log("Google orqali ro'yxatdan o'tish bekor qilindi:", error.message);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-base-100 text-[#3c3c3c]">
      <div className="mx-auto flex w-full max-w-[1080px] items-center justify-between p-[20px]">
        <div className="flex items-center gap-[10px]">
          <div className="flex h-[38px] w-[38px] items-center justify-center rounded-[10px] bg-[#58cc02] text-[22px] text-white">
            <FaKiwiBird />
          </div>
          <span className="text-[24px] font-black text-[#58cc02]">Duolingua</span>
        </div>

        <button
          onClick={() => navigate("/")}
          className="btn btn-outline rounded-[12px] border-[2px] border-[#e5e5e5] font-extrabold uppercase text-[#1cb0f6] shadow-[0_3px_0_#e5e5e5]"
        >
          Вход
        </button>
      </div>

      <div className="flex flex-1 items-center justify-center px-[16px] pb-[40px]">
        <div className="w-full max-w-[400px]">
          <h1 className="mb-[24px] text-center text-[26px] font-black">
            Создать профиль
          </h1>

          <form onSubmit={handleRegister} className="flex flex-col gap-[12px]">
            <div className="flex gap-[10px]">
              <input
                required
                placeholder="Имя"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="input input-bordered w-1/2 rounded-[14px] border-[2px] bg-[#f7f7f7] font-bold"
              />
              <input
                required
                placeholder="Фамилия"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="input input-bordered w-1/2 rounded-[14px] border-[2px] bg-[#f7f7f7] font-bold"
              />
            </div>

            <input
              required
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="input input-bordered w-full rounded-[14px] border-[2px] bg-[#f7f7f7] font-bold"
            />

            <input
              required
              type="email"
              placeholder="Эл. почта"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input input-bordered w-full rounded-[14px] border-[2px] bg-[#f7f7f7] font-bold"
            />

            <input
              required
              type="password"
              placeholder="Пароль"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input input-bordered w-full rounded-[14px] border-[2px] bg-[#f7f7f7] font-bold"
            />

            <button
              type="submit"
              className="btn mt-[6px] w-full rounded-[14px] border-none bg-[#1cb0f6] font-black uppercase text-white shadow-[0_4px_0_#1899d6] hover:bg-[#23b8ff]"
            >
              Создать аккаунт
            </button>
          </form>

          <div className="divider text-[12px] font-extrabold text-[#afafaf]">ИЛИ</div>

          <button
            type="button"
            onClick={handleGoogle}
            className="btn btn-outline flex w-full items-center gap-[10px] rounded-[14px] border-[2px] border-[#e5e5e5] font-extrabold uppercase text-[#3c3c3c] shadow-[0_4px_0_#e5e5e5]"
          >
            <FaGoogle className="text-[18px] text-[#ea4335]" />
            <span>Google orqali davom ettirish</span>
          </button>
        </div>
      </div>
    </div>
  );
}

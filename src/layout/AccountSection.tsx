import { LogInIcon, UserPlusIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import MyButton from "../components/MyButton";

const AccountSection = () => {
  const navigate = useNavigate();

  return (
    <div className="flex gap-5 bg-gray-100 p-5 rounded-md border border-gray-200 justify-center">
      <MyButton text="Login" icon={LogInIcon} onClick={() => navigate("/login")} />
      <MyButton text="Register" icon={UserPlusIcon} onClick={() => navigate("/register")} />
    </div>
  );
};

export default AccountSection;

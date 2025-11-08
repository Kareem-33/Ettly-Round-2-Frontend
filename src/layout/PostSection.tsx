import { SendIcon } from "lucide-react";
import useUserStore from "../stores/user.store";
import MyButton from "../components/MyButton";
import MyInput from "../components/MyInput";
import useCalculationStore from "../stores/calculation.store";
import { useState } from "react";
import toast from "react-hot-toast";

const PostSection = () => {
  const { user } = useUserStore();
  const { createCalculation } = useCalculationStore();
  const [number, setNumber] = useState<number | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (number === null) return toast.error("Please enter a number.");
    createCalculation(number);
    setNumber(null);
  };
  return (
    <div className="flex gap-5 bg-gray-100 p-5 rounded-md border border-gray-200">
      <div className="h-10 w-10 flex items-center justify-center bg-blue-600 text-white rounded-full">
        {user?.username?.charAt(0).toUpperCase()}
      </div>
      <form className="flex gap-5 flex-1" noValidate onSubmit={handleSubmit}>
        <MyInput
          type="number"
          name="number"
          placeholder="Type number to start a calculation tree..."
          className="flex-1"
          value={number ? number : ""}
          onChange={(e) => {
          const value = e.target.value;
          setNumber(value === "" ? null : parseInt(value, 10));
        }}
        />
        <MyButton
          type="submit"
          text="Submit"
          icon={SendIcon}
          onClick={() => {}}
        />
      </form>
    </div>
  );
};

export default PostSection;

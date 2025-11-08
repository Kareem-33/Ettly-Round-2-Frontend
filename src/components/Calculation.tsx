import { useState } from "react";
import { ReplyIcon } from "lucide-react";
import useCalculationStore, { type ICalculationNode } from "../stores/calculation.store";
import MyInput from "./MyInput";
import MyButton from "./MyButton";
import toast from "react-hot-toast";

interface CalculationProps {
  level?: number;
  calculation: ICalculationNode;
}

const Calculation = ({ level = 1, calculation }: CalculationProps) => {
  const { replyToCalculation } = useCalculationStore();
  const [operation, setOperation] = useState("");
  const [rightNumber, setRightNumber] = useState<number | "">("");

  const handleReply = async () => {
    if (!operation || rightNumber === "") return toast.error("Please enter the operation and the operand.");
    await replyToCalculation(calculation._id, operation, Number(rightNumber));
    setOperation("");
    setRightNumber("");
  };

  const indentPx = (level - 1) * 25; // levels spacing

  const parentValue = calculation.parentId?.value ?? null;
  const expr =
    parentValue !== null && calculation.operation
      ? `${parentValue}${calculation.operation}${calculation.rightNumber} = ${calculation.value}`
      : `${calculation.value}`;

  return (
    <div style={{ marginLeft: indentPx }} className="mb-4">
      <div className="flex gap-5 bg-gray-100 p-5 rounded-md border border-gray-200">
        <div className="flex flex-col items-center gap-2">
          <div className="h-12 w-12 flex items-center justify-center bg-blue-600 text-white rounded text-2xl">
            {calculation.user?.username?.charAt(0).toUpperCase()}
          </div>
          <div className="text-center font-semibold text-sm">
            {calculation.user?.username}
          </div>
        </div>

        <div className="flex flex-col self-start flex-1">
          <div className="text-gray-500 text-xs">
            {new Date(calculation.createdAt).toLocaleString("en-GB")}
          </div>
          <div className="font-bold text-2xl">{expr}</div>
          <div className="text-gray-500 text-xs">Level: {level}</div>
        </div>

        {level < 6 && ( // max level
          <div className="flex flex-col gap-2 w-36">
            <select
              value={operation}
              onChange={(e) => setOperation(e.target.value)}
              className="border border-gray-300 rounded px-2 h-9"
            >
              <option value="">Operation</option>
              <option value="+">+</option>
              <option value="-">-</option>
              <option value="*">×</option>
              <option value="/">÷</option>
            </select>

            <MyInput
              type="number"
              name="rightNumber"
              value={rightNumber}
              onChange={(e) => setRightNumber(e.target.value === "" ? "" : Number(e.target.value))}
              placeholder="Operand"
            />

            <MyButton text="Reply" icon={ReplyIcon} onClick={handleReply} />
          </div>
        )}
      </div>

      {/* children recursively */}
      {calculation.children && calculation.children.length > 0 && (
        <div className="mt-3">
          {calculation.children.map(child => (
            <Calculation key={child._id} level={(level || 1) + 1} calculation={child} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Calculation;

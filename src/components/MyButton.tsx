interface MyButtonProps {
  icon: any;
  text: string;
  type?: "button" | "submit" | "reset";
  className?: string;
  onClick?: () => void;
}

const MyButton = ({
  icon: Icon,
  text,
  type = "button",
  className = "",
  onClick = () => {},
}: MyButtonProps) => {
  return (
    <button
      type={type}
      className={`h-10 px-4 bg-blue-600 text-white rounded cursor-pointer
        hover:bg-blue-500 transition-all duration-300 flex gap-2 items-center justify-center ${className}`}
      onClick={onClick}
    >
      <Icon size={20} />
      {text}
    </button>
  );
};

export default MyButton;

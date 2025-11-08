import AccountSection from "../layout/AccountSection";
import PostSection from "../layout/PostSection";
import useUserStore from "../stores/user.store";
import MyButton from "../components/MyButton";
import { LogOutIcon } from "lucide-react";
import useCalculationStore from "../stores/calculation.store";
import Calculation from "../components/Calculation";

const HomePage = () => {
  const { user, logout } = useUserStore();
  const { tree } = useCalculationStore();

  return (
    <div className="flex flex-col gap-10">
      {user && (
        <div className="flex items-center justify-between">
          <h1 className="text-4xl font-semibold">Hello, {user.username}</h1>
          <MyButton text="Logout" onClick={logout} icon={LogOutIcon} />
        </div>
      )}

      {user ? <PostSection /> : <AccountSection />}

      <div className="flex flex-col gap-5">
        <h2 className="text-2xl font-semibold">Recent trees</h2>

        {tree.length === 0 ? (
          <p className="text-gray-500 mt-5">No tree yet.</p>
        ) : (
          <div className="flex flex-col gap-5">
            {tree.map(node => (
              <>
                <Calculation key={node._id} level={1} calculation={node} />
                <hr />
              </>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;

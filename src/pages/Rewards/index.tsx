import AdminReward from "./AdminReward";
import UserReward from "./UserReward";
import { useTransaction } from "src/hooks/form/useTransaction";
import { useEffect } from "react";
import { useAuth } from "src/hooks/useAuth";

function Rewards() {
  const { permission } = useAuth();
  const { getPoints } = useTransaction();

  useEffect(() => {
    getPoints()
  }, [])

  return (
    <>
      {permission["rewardsAdmin"] ? (
        <AdminReward />
      ) : (<UserReward />)}
    </>
  );
}

export default Rewards;

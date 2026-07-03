import { useAuth } from "src/hooks/useAuth";
import BrandCultureStrategyAdmin from "src/pages/Admin/BrandCultureStrategyAdmin";
import PersonalCultureStrategy from "src/pages/User/PersonalCultureStrategy";

function BrandCultureStrategy() {
const { permission, user } = useAuth();
  return (
    <>
      {permission['BCSAdmin'] ? <BrandCultureStrategyAdmin /> : <PersonalCultureStrategy />}
    </>
  );
}


export default BrandCultureStrategy;
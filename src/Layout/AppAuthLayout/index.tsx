import { Outlet } from "react-router-dom";
import AuthSlider from "src/components/AuthSlider";
import Styles from "./styles.module.scss";

const AuthLayout = () => {
  return (
    <div>
      <div className={Styles.mainAuthLayout}>
        <div className={`${Styles.authLayoutChildrens} ${Styles.authLayoutChildrensHide}`}>
          <AuthSlider />
        </div>
        <div className={Styles.authLayoutChildrens}> <Outlet></Outlet> </div>
      </div>
    </div>
  );
};

export default AuthLayout;

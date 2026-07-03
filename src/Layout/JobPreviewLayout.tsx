import React from "react";
import AuthSlider from "src/components/AuthSlider";
import Styles from "./styles.module.scss";

const JobPreviewLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <div className={Styles.mainAuthLayout}>
        <div className={Styles.authLayoutChildrens}>
          <AuthSlider />
        </div>
        <div className={Styles.authLayoutChildrens}>{children}</div>
      </div>
    </div>
  );
};

export default JobPreviewLayout;

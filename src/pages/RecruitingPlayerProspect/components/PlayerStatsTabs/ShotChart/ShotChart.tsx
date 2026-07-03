const NBAshotChart = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/playersImages/NBA-shotChart.png";
const MLBshotChart = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/playersImages/MLB-shotChart.png";
import Styles from "./styles.module.scss";
import RobiAnalyzePlayer from "src/pages/Admin/AdminHome/Components/RobiAnalyze/RobiAnalyzePlayer";

const ShotChart = ({Sport}) => {
  return (
    <div>
      <div className="my-2">
        <RobiAnalyzePlayer />
      </div>
      {Sport ==="washington-wizards" || Sport === "minnesota-timberwolves"  || Sport == "la-clippers"? (
        <div className={`mt-2 ${Styles.PlayerGroundMain}`}>
          <div className={Styles.bgImage}>
            <img
              src={NBAshotChart}
              alt="playground image"
              className={Styles.responsiveImage}
            />
          </div>
        </div>
      ) : (
        <div className={`mt-2 ${Styles.PlayerGroundMain}`}>
          <div className={Styles.bgImage}>
            <img
              src={MLBshotChart}
              alt="playground image"
              className={Styles.responsiveImage}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ShotChart;

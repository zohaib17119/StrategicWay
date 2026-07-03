import MatchingTest from "src/pages/Admin/AdminHome/Components/MatchingTest";
import SkeletonLoading from "../SkeletonLoading";
import "./style.scss";
import { useGds } from "src/hooks/form/useGds";
import ReconciliationGraphLoader from "../SkeltonLoaders/ReconciliationGraphLoader";

const Bullet = ({
  backgroundColor,
  size = "10px",
}: {
  backgroundColor: string;
  size?: string;
}) => (
  <div
    className="CirecleBullet"
    style={{
      backgroundColor: `var(${backgroundColor})`,
      width: size,
      height: size,
      borderRadius: size,
      margin: "3px 0px 0px 8px",
    }}
  ></div>
);

const ReconciliationGraph = (props: any) => {
  const {
    store: { newDashboardData, newDashboardDataStatus }
  } = useGds();

  return (
    <>
      <SkeletonLoading
        loaded={newDashboardDataStatus === "pending" ? false : true}
        loader={<ReconciliationGraphLoader />}
      >
        <div className="mt-4">
          <MatchingTest
            matchRate={
              newDashboardData ? newDashboardData?.data?.[0]?.match_per : 0
            }
            arIssues={0}
            apIssues={
              newDashboardData ? newDashboardData?.data?.[0]?.disc_per : 0
            }
          />

          {/* <div className="diter">
            <input
              type="date"
              value={pendingStart}
              onChange={(e) => setPendingStart(e.target.value)}
              max={pendingEnd || undefined}
            />
            <input
              type="date"
              value={pendingEnd}
              onChange={(e) => setPendingEnd(e.target.value)}
              min={pendingStart || undefined}
            />
          </div> */}
          <ul className="d-flex flex-wrap justify-content-center gap-1 mt-5">
            <li className="dflexCenter align-items-start score ">
              <Bullet backgroundColor={"--dark-secondary"} size="10px" />
              <div className="BulletLabel">
                <div className="scoreFontSize">{"AP Issues"}</div>
                <div className="scoreFontSize">
                  {newDashboardData ? newDashboardData?.data?.[0]?.disc_per : 0}
                  %
                </div>
              </div>
            </li>
            <li className="dflexCenter align-items-start score ">
              <Bullet backgroundColor={"--primary"} size="10px" />
              <div className="BulletLabel">
                <div className="scoreFontSize">{"Matched"}</div>
                <div className="scoreFontSize">
                  {newDashboardData
                    ? newDashboardData?.data?.[0]?.match_per
                    : 0}{" "}
                  %
                </div>
              </div>
            </li>
          </ul>
        </div>
      </SkeletonLoading>
    </>
  );
};
export default ReconciliationGraph;

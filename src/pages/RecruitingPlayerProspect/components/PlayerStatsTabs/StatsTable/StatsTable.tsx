import Styles from "src/pages/PlayerRoster/components/rosters.module.scss";
import Heading from "src/components/common/Heading";
import SkeletonLoading from "src/components/SkeletonLoading";
import PlayerRosterTableLoader from "src/components/SkeltonLoaders/PlayerRosterTableLoader";
import { useSports } from "src/hooks/form/useSports";
import { useAppSelector } from "src/store";

const StatsTable = ({ data, title }) => {
  const {
    store: { status },
  } = useSports(null);
  const selectedSportsModule = useAppSelector((state) => state.auth.selectedSportsModule);

  return (
    <>
      <div className="row p-0 m-0">
        <div className="col-md-12 p-0 m-0">
          <div className={Styles.tableHeading}>
            <Heading
              label={title}
              variant="heading4"
              className="graphik-semibold f16 mt-0 c-white"
            />
          </div>
        </div>
      </div>
      <div className={Styles.TableMainWrapper}>
        <table className="table table-striped" style={{ border: "0px" }}>
          <thead className={Styles.TableHead}>
            <tr>
              <th style={{ border: "0px" }}>
                <Heading
                  label={"By Year"}
                  variant="heading6"
                  className="graphik-semibold f11"
                />
              </th>
                <th style={{ border: "0px" }}>
                <Heading
                  label={"Team"}
                  variant="heading6"
                  className="graphik-semibold f11"
                />
              </th>
              {/* Map dynamic labels */}
              {data?.labels?.map((item, index) => (
                <th key={index} style={{ border: "0px" }}>
                  <Heading
                    label={item}
                    variant="heading6"
                    className="graphik-semibold f11"
                  />
                </th>
              ))}
            </tr>
          </thead>
          <SkeletonLoading
            loaded={status !== "pending"}
            loader={<PlayerRosterTableLoader rows={1} columns={18} />}
          >
            <tbody className="table-hover">
              <tr>
                <td style={{ border: "0px" }}>
                  <Heading
                    label={"23-24"}
                    variant="heading4"
                    className="graphik-reg f14"
                  />
                </td>
                {
                  selectedSportsModule === "washington-wizards" || selectedSportsModule ==="la-clippers" ? (
                    <td style={{ border: "0px" }}>
                      <Heading
                        label={"WAS"}
                        variant="heading4"
                        className="graphik-reg f14"
                      />
                    </td>
                  ) :
                  selectedSportsModule === "minnesota-timberwolves" ? (
                    <td style={{ border: "0px" }}>
                      <Heading
                        label={"MIN"}
                        variant="heading4"
                        className="graphik-reg f14"
                      />
                    </td>
                  )
                    : selectedSportsModule === "atlanta-falcons" ? (
                      <td style={{ border: "0px" }}>
                        <Heading
                          label={"ATL"}
                          variant="heading4"
                          className="graphik-reg f14"
                        />
                      </td>
                    ) : selectedSportsModule === "atlanta-braves" ? 
                    (
                      <td style={{ border: "0px" }}>
                        <Heading
                          label={"ATL"}
                          variant="heading4"
                          className="graphik-reg f14"
                        />
                      </td>
                    ) : null
                  
                }
                {data?.totals?.map((item, index) => (
                  <td key={index} style={{ border: "0px" }}>
                    <Heading
                      label={item || "N/A"}
                      variant="heading4"
                      className="graphik-reg f14"
                    />
                  </td>
                ))}
              </tr>
            </tbody>
          </SkeletonLoading>
        </table>
      </div>
    </>
  );
};

export default StatsTable;

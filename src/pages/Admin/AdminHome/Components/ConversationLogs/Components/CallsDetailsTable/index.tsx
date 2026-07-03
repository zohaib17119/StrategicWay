import { useEffect, useState } from "react";
import {Spinner, Alert } from "react-bootstrap";
import Heading from "src/components/common/Heading";
import Styles from "./styles.module.scss";
import { useNavigate } from "react-router-dom";
import { FaRegFileAlt } from "react-icons/fa";
import { useSalesAssistant } from 'src/hooks/form/useSalesAssistant';
import PaginationComponent from "src/components/Pagination";
import { Calduration } from "src/utils/calculateCallDuration";
import SearchComponent from "src/components/SearchComponent";
import { formatDateTime } from "src/utils/formatDateTime";
import { getOutComeDotsColor } from "src/utils/getOutComeDotsColor";
import { validateOutcome } from "src/utils/validateOutcome";
import moment from "moment";
import { capitalizeUppercaseSentence } from "src/utils/text";

const CallsDetailsTable = () => {
  const navigate = useNavigate();
  const { getAllSalesAssistants, salesAssistantStore: { salesAssistants, total } } = useSalesAssistant();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [salesAssistantFilter, setSalesAssistantFilter] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const limit = 10;

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        await getAllSalesAssistants({ page: currentPage, limit: limit, query: salesAssistantFilter });
      } catch (err) {
        setError("Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [currentPage]);

  const handleReviewClick = (id) => {
    navigate(`/call-center/${id}`);
  };

  return (
    <>
      <div className="row p-0 m-0">
        <div className="col-md-4 p-0 m-0">
          <div className="AlignTheSearchAndHeading">
            <Heading
              label={`${total} Recordings`}
              variant="heading5"
              className="graphik-light c-gray mb-2 mt-4"
            />
            <SearchComponent
              placeholder="Search Contacts"
              endPoint="/sales-assistant/search"
              searchField="userName, userEmail, userPhone"
              redirectUrl={`/essity-dashboard-callcenter`}
              variant="search4"
            />
          </div>
        </div>
      </div>
      {loading ? (
        <Spinner className="mt-2 justify-content-center" animation="border" />
      ) : error ? (
        <Alert variant="danger" className="mt-2 justify-content-center">{error}</Alert>
      ) : salesAssistants?.length === 0 ? (
        <Alert variant="warning" className="mt-2 justify-content-center">No data found</Alert>
      ) : (
        <div className={Styles.TableMainWrapper}>
          <table>
            <thead className={Styles.TableHead}>
              <tr>
                <th>
                  <Heading
                    label={"Contact"}
                    variant="heading4"
                    className="graphik-reg-i c-gray"
                  />
                </th>
                <th>
                  <Heading
                    label={"Direction"}
                    variant="heading4"
                    className="graphik-reg-i c-gray"
                  />
                </th>
                <th>
                  <Heading
                    label={"Duration"}
                    variant="heading4"
                    className="graphik-reg-i c-gray"
                  />
                </th>
                <th>
                  <Heading
                    label={"Date"}
                    variant="heading4"
                    className="graphik-reg-i c-gray"
                  />
                </th>
                <th>
                  <Heading
                    label={"Outcome"}
                    variant="heading4"
                    className="graphik-reg-i c-gray"
                  />
                </th>
                <th>
                  <Heading
                    label={"Source"}
                    variant="heading4"
                    className="graphik-reg-i c-gray"
                  />
                </th>
                <th>
                  <Heading
                    label={"Recording"}
                    variant="heading4"
                    className="graphik-reg-i c-gray"
                  />
                </th>
              </tr>
            </thead>
            <tbody>
              {salesAssistants?.map((recording, index) => {
                const duration = moment.duration(recording?.duration, 'seconds');
                const minutes = Math.floor(duration.asMinutes());
                const seconds = Math.floor(duration.seconds());
                const formattedDuration = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

                return (
                  <tr key={index} >
                    <td>
                      <Heading
                        label={recording?.contactInfo?.name || "N/A"}
                        variant="heading4"
                        className="graphik-reg"
                      />
                    </td>
                    <td>
                      <Heading
                        label={recording?.callType || "N/A"}
                        variant="heading4"
                        className="graphik-reg"
                      />
                    </td>
                    <td>
                      <Heading
                        label={formattedDuration}
                        variant="heading4"
                        className="graphik-reg"
                      />
                    </td>
                    <td>
                      <Heading
                        label={moment(recording?.endTime).format('MM-DD-YYYY')}
                        variant="heading4"
                        className="graphik-reg"
                      />
                    </td>
                    <td>
                      <div className={Styles.AlignTheIconAndHeading}>
                        <div
                          className={Styles.StatusFilterCircle}
                          style={getOutComeDotsColor(recording?.outCome)}
                        ></div>
                        <Heading
                          label={capitalizeUppercaseSentence(validateOutcome(recording?.outCome))}
                          variant="heading4"
                          className="graphik-reg"
                        />
                      </div>
                    </td>
                    <td>
                      <Heading
                        label={recording?.source}
                        variant="heading4"
                        className="graphik-reg text-capitalize"
                      />
                    </td>
                    <td
                      className="c-primary"
                      onClick={() => handleReviewClick(recording?._id)}
                      style={{ cursor: "pointer" }}
                    >
                      <div className={Styles.AlignTheIconAndHeading}>
                        <FaRegFileAlt />
                        <Heading
                          label="Review"
                          variant="heading4"
                          className="c-primary ml-10px"
                        />
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody >
          </table>
        </div >
      )}
      <div className={`row row-cols-12 my-3 text-center`}>
        <PaginationComponent
          currentPage={1}
          limit={limit}
          setCurrentPage={() => { }}
          total={10}
        />
      </div>
    </>
  );
};



export default CallsDetailsTable;

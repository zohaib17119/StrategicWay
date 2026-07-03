import { Table } from "react-bootstrap";
import Heading from "src/components/common/Heading";
import Styles from "../styles.module.scss";
import { getOutComeDotsColor } from "src/utils/getOutComeDotsColor";
import { validateOutcome } from 'src/utils/validateOutcome';
import { Calduration } from "src/utils/calculateCallDuration";
import moment from "moment";
import { useCrm } from "src/hooks/form/useCrm";

const CallsDetails = ({CallData}) => {

  const { hours, minutes, seconds } = Calduration(CallData?.duration);

  const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;
  const formattedSeconds = seconds < 10 ? `0${seconds}` : seconds;

  const { store: { crmCall } } = useCrm(null);

  return (
    <>
    {CallData ?(
      <Table hover className="mt-4">
        <tbody>
          <tr>
            <td>
              <Heading
                label={"Duration"}
                variant="heading4"
                className="graphik-reg c-gray"
              />
            </td>
            <td>
              {
                !crmCall?.duration ?
                <Heading
                  label={isNaN(hours) || isNaN(minutes) || isNaN(seconds) ? (
                    "N/A"
                  ) : (
                    hours > 0 ? `${hours}:${formattedMinutes}:${formattedSeconds}` : `${formattedMinutes}:${formattedSeconds}`
                  )}
                  variant="heading4"
                  className="graphik-reg"
                />
                :
                <Heading
                  label={crmCall?.duration || "N/A"}
                  variant="heading4"
                  className="graphik-reg"
                />
              }
            </td>
          </tr>
          <tr>
            <td>
              <Heading
                label={"Date"}
                variant="heading4"
                className="graphik-reg c-gray"
              />
            </td>
            <td>
              <Heading
                label={moment(CallData?.endTime).format('MM-DD-YYYY (hh:mm:ss) ')}
                variant="heading4"
                className="graphik-reg"
              />
            </td>
          </tr>
          <tr>
            <td>
              <Heading
                label={"Direction"}
                variant="heading4"
                className="graphik-reg c-gray"
              />
            </td>
            <td>
              <Heading
                label={CallData?.callType || "N/A"}
                variant="heading4"
                className="graphik-reg"
              />
            </td>
          </tr>
          <tr>
            <td>
              <Heading
                label={"OutCome"}
                variant="heading4"
                className="graphik-reg c-gray"
              />
            </td>
            <td className={Styles.AlignTheIconAndHeading}>
              <div
                className={Styles.StatusFilterCircle}
                style={getOutComeDotsColor(CallData?.outCome)}
              ></div>
              <Heading
                label={validateOutcome(CallData?.outCome)}
                variant="heading4"
                className="graphik-reg"
              />
            </td>
          </tr>
          <tr>
            <td>
              <Heading
                label={"Phone Number"}
                variant="heading4"
                className="graphik-reg c-gray"
              />
            </td>
            <td>
              <Heading
                label={CallData?.contactInfo?.number || crmCall?.contactId?.phoneNumber || "N/A"}
                variant="heading4"
                className="graphik-reg"
              />
            </td>
          </tr>
        </tbody>
      </Table>
    ):(
      <Heading className="graphik-light c-gray d-flex justify-content-center mt-2" label={"No Call Details Found"} variant="heading4" />
    )}
    </>
  );
};

export default CallsDetails;

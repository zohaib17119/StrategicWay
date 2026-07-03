import moment from "moment";
import { TbDownload } from "react-icons/tb";
import Button from 'src/components/common/Button'

const OfferLetterView = ({ offerLetterDetail }) => {
  return (
    <div className="offerletterDetails">
      <table>
        <tr className="offerletterDescriptionTableRow">
          <td className="offerletterDescription">Applicant</td>
          <td className="__offerletterEntities__">
            {offerLetterDetail?.applicantId?.applicantName}
          </td>
        </tr>
        <tr className="offerletterDescriptionTableRow">
          <td className="offerletterDescription">Start Date</td>
          <td className="__offerletterEntities__">
            {moment(offerLetterDetail?.startDate).format("MM-DD-YYYY")}
          </td>
        </tr>
        <tr className="offerletterDescriptionTableRow">
          <td className="offerletterDescription">End Date</td>
          <td className="__offerletterEntities__">
            {moment(offerLetterDetail?.offerExpires).format("MM-DD-YYYY")}
          </td>
        </tr>
        <tr className="offerletterDescriptionTableRow">
          <td className="offerletterDescription">Applicant Email</td>
          <td className="__offerletterEntities__">{offerLetterDetail?.applicantEmail}</td>
        </tr>
        <tr className="offerletterDescriptionTableRow">
          <td className="offerletterDescription">Job Type</td>
          <td className="__offerletterEntities__">{offerLetterDetail?.jobId?.jobType}</td>
        </tr>
        <tr className="offerletterDescriptionTableRow">
          <td className="offerletterDescription">Salary</td>
          <td className="__offerletterEntities__">${offerLetterDetail?.salary}</td>
        </tr>
        <tr className="offerletterDescriptionTableRow">
          <td className="offerletterDescription">Salary rate</td>
          <td className="__offerletterEntities__">
            {offerLetterDetail?.salaryRateId?.name}
          </td>
        </tr>
        <tr className="offerletterDescriptionTableRow">
          <td className="offerletterDescription">Status</td>
          <select className="offerletter_select mt-1" disabled={true}>
            <option value="">{offerLetterDetail?.applicantId?.status}</option>
            <option value="">Unsent</option>
            <option value="">Pending</option>
            <option value="">Accepted</option>
            <option value="">Declined</option>
          </select>
        </tr>
        <div className="mt-5">
            <a
              href={offerLetterDetail?.documentURL}
              download
            >
            <Button
                  label=" Download Offer Letter"
                  color="secondary"
                  icon={<TbDownload />}
                  iconLocation="before"
                  size="medium"
                  type="button"
                />
            </a>
        </div>
      </table>
    </div>
  );
};

export default OfferLetterView;

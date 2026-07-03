import moment from "moment";

const JobView = ({ jobDetail }) => {
  return (
    <>
      <div className="employee_details">
        <table>
          <tr className="employee_description_tr">
            <td className="employee_description">Detaprtment</td>
            <td className="__employee__">{jobDetail?.department}</td>
          </tr>
          <tr className="employee_description_tr">
            <td className="employee_description">Start Date</td>
            <td className="__employee__">
              {moment(jobDetail?.startDate)?.format("MM-DD-YYYY")}
            </td>
          </tr>
          <tr className="employee_description_tr">
            <td className="employee_description">Location</td>
            <td className="__employee__">{jobDetail?.location}</td>
          </tr>
          <tr className="employee_description_tr">
            <td className="employee_description">Salary</td>
            <td className="__employee__">${jobDetail?.salary}</td>
          </tr>
          <tr className="employee_description_tr">
            <td className="employee_description">Salary rate</td>
            <td className="__employee__">{jobDetail?.salaryRate}</td>
          </tr>
          <tr className="employee_description_tr">
            <td className="employee_description">Job Openings</td>
            <td className="__employee__">{jobDetail?.openings}</td>
          </tr>
          <tr className="employee_description_tr">
            <td className="employee_description">Job Type</td>
            <td className="__employee__">{jobDetail?.jobType}</td>
          </tr>
        </table>
      </div>
      <div className="job_job_decription_cont">
        <div className="job_job_decription">Job Description</div>
        <div
          className="__employee__det"
          dangerouslySetInnerHTML={{
            __html: jobDetail?.jobDescription,
          }}
        />
      </div>
    </>
  );
};

export default JobView;

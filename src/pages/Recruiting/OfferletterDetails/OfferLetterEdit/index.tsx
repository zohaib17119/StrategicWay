import { useState, useRef, lazy } from "react";
import { useSelector } from "react-redux";
import { Form, Col } from "react-bootstrap";
import { toast } from "react-toastify";
import { useRecruitment } from "src/hooks/form/useRecruitment";
const InputField = lazy(() => import("src/components/common/Form/InputField"));
const SelectOne = lazy(() => import("src/components/common/Form/SelectOne"));
import Button from 'src/components/common/Button'

const OfferLetterEdit = ({ offerLetterDetail, submitHandler }) => {
  const {
    offerLetterEdit: {
      control,
      handleSubmit,
      watch,
      register,
      setValue,
      reset,
      clearErrors,
      formState: { errors },
    },
  } = useRecruitment(null);
  const { salary_frequency } = useSelector((state: any) => state.global);
  const [selectedOfferLetterSalaryRate, setSelectedOfferLetterSalaryRate] =
    useState([]);
  const [offerLetter, setOfferLetter] = useState(null);
  const offerLetterFile = useRef(null);
  const uploadDocument = (event, type) => {
    event.preventDefault();
    if (type == "offerLetter") {
      offerLetterFile.current.click();
    }
  };
  const handleChange = (event, type) => {
    const fileUploaded = event.target.files[0];
    if (type == "offerLetter") {
      setOfferLetter(fileUploaded);
    }
  };
  const dropdownOnChange = (selectedOption, type) => {
    setSelectedOfferLetterSalaryRate(selectedOption);
    setValue("salaryRateId", selectedOption?._id);
    clearErrors("salaryRateId");
  };
  const onSubmit = (data) => {
    if (data) {
      if (data == null && offerLetter == null)
        return toast.error("Please update any field for save changes");
      let payload = { ...data };
      submitHandler(payload, offerLetter);
    }
  };
  return (
    <>
      <Form
        className={`needs-validation editOfferLetterForm mt-4`}
        onSubmit={handleSubmit(async (data) => await onSubmit(data))}
      >
        <div className="offerletterDetails">
          <table>
            <tr className="offerletterDescriptionTableRow">
              <td className="offerletterDescription">Start Date</td>
              <td className="__offerletterEntities__">
                <Form.Group as={Col} md="12">
                  <InputField
                    control={control}
                    type="date"
                    min={new Date().toISOString().split("T")[0]}
                    defaultValue={new Date(offerLetterDetail?.startDate)
                      .toISOString()
                      .substring(0, 10)}
                    name="startDate"
                    placeholder="Select start date"
                    haveMarginVertical={false}
                    color="transparent"
                    varaint="square"
                  />
                </Form.Group>
              </td>
            </tr>
            <tr className="offerletterDescriptionTableRow">
              <td className="offerletterDescription">End Date</td>
              <td className="__offerletterEntities__">
                <Form.Group as={Col} md="12">
                  <InputField
                    control={control}
                    type="date"
                    min={new Date().toISOString().split("T")[0]}
                    defaultValue={new Date(offerLetterDetail?.offerExpires)
                      .toISOString()
                      .substring(0, 10)}
                    name="offerExpires"
                    placeholder="Select offer expires"
                    haveMarginVertical={false}
                    color="transparent"
                    varaint="square"
                  />
                </Form.Group>
              </td>
            </tr>
            <tr className="offerletterDescriptionTableRow">
              <td className="offerletterDescription">Applicant Email</td>
              <td className="__offerletterEntities__">
                <Form.Group as={Col} md="12">
                  <InputField
                    control={control}
                    type="text"
                    name="applicantEmail"
                    placeholder="Applicant Email"
                    haveMarginVertical={false}
                    color="transparent"
                    varaint="square"
                  />
                </Form.Group>
              </td>
            </tr>
            <tr className="offerletterDescriptionTableRow">
              <td className="offerletterDescription">Salary</td>
              <td className="__offerletterEntities__">
                <Form.Group as={Col} md="12">
                  <InputField
                    control={control}
                    type="number"
                    name="salary"
                    placeholder="Enter Salary"
                    haveMarginVertical={false}
                    color="transparent"
                    varaint="square"
                  />
                </Form.Group>
              </td>
            </tr>
            <tr className="offerletterDescriptionTableRow">
              <td className="offerletterDescription">Salary rate</td>
              <td className="__offerletterEntities__">
                <Form.Group as={Col} md="12">
                  <SelectOne
                    value={selectedOfferLetterSalaryRate}
                    options={salary_frequency}
                    placeholder={
                      offerLetterDetail?.jobId?.salaryRate
                        ? offerLetterDetail?.jobId?.salaryRate
                        : "Select salary rate"
                    }
                    variant="squared"
                    getOptionLabel={(option) => option.name}
                    getOptionValue={(option) => option.name}
                    onChange={(e: any) => dropdownOnChange(e, "salaryRateId")}
                  />
                  <p className="c-secondary f16" id={`validation-schema-jobId`}>
                    {errors?.salaryRateId ? "Please select salary rate" : ""}
                  </p>
                </Form.Group>
              </td>
            </tr>
            <tr className="offerletterDescriptionTableRow">
              <td className="offerletterDescription">Offer Letter</td>
              <td className="__offerletterEntities__">
                <Button
                  variant="outlined"
                  label={
                    offerLetter !== null
                      ? `${String(offerLetter?.name)?.slice(0, 15)}...`
                      : `${String(offerLetterDetail?.documentURL)?.slice(
                          0,
                          15
                        )}...`
                  }
                  color="primary"
                  size="medium"
                  type="button"
                  customClasses="documentSubmission"
                  onClick={(e) => uploadDocument(e, "offerLetter")}
                />
                <Form.Control
                  type="file"
                  ref={offerLetterFile}
                  name="documentURL"
                  className="d-none"
                  accept=".pdf,application/pdf,.doc,.docx,.xml,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  onChange={(e) => handleChange(e, "offerLetter")}
                />
              </td>
            </tr>
          </table>
        </div>
        <Button
          variant="filled"
          label="Save Changes"
          color="primary"
          size="medium"
          type="submit"
          customClasses="adjustTheJobsSaveChnagesBtnHeightWidth mt-5 ms-4"
        />
      </Form>
    </>
  );
};

export default OfferLetterEdit;

const customStylesSelect = {
  control: (provided, state) => ({
    ...provided,
    background: "#fff",
    minHeight: "30px",
    height: "30px",
    boxShadow: state.isFocused ? null : null,
  }),

  valueContainer: (provided, state) => ({
    ...provided,
    height: "30px",
    padding: "0 6px",
  }),

  input: (provided, state) => ({
    ...provided,
    margin: "0px",
  }),
  indicatorSeparator: (state) => ({
    display: "none",
  }),
  indicatorsContainer: (provided, state) => ({
    ...provided,
    height: "30px",
  }),
};

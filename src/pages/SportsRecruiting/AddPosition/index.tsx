import { useState, useEffect } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { useNavigate, useLocation } from "react-router-dom";
import { Col, Row, Form } from "react-bootstrap";
import Styles from "./styles.module.scss";
import Button from "src/components/common/Button";
import QuillEditorComponent from "src/components/QuillEditorComponent";
import { useSportsRecruitment } from "src/hooks/form/useSportsRecruitment";
import { RxCross1 } from "react-icons/rx";
import { IoAddOutline } from "react-icons/io5";
import Heading from "src/components/common/Heading";
import LocationField from "src/components/common/Form/LocationField";
import { ILocation } from "src/types/global";

interface FormData {
  positionTitle: string;
  experience: string;
  skills: string[];
  location: string;
  season: string;
  openings: number;
  positionDescription: string;
  interviewQuestions: { id: string; question: string }[];
  locationObj: ILocation | null;
}

const regexForRemovingHTMLElements = /(<([^>]+)>)/gi;

const AddPosition = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [positionDescription, setPositionDescription] = useState<string>("");
  const [locationObj, setLocationObj] = useState<ILocation | null>(null);

  const { control, handleSubmit, register, formState: { errors }, getValues, setValue } = useForm<FormData>({
    mode: "onSubmit",
  });

  const { fields: interviewQuestionsFields, append: addQuestion, remove: removeQuestion } = useFieldArray({
    control,
    name: "interviewQuestions",
  });

  const { addSportsTeamNeeds } = useSportsRecruitment();

  useEffect(() => {
    const savedData = localStorage.getItem("addPositionFormData");
    if (savedData) {
      const parsedData = JSON.parse(savedData);
      if (Array.isArray(parsedData.skills)) {
        parsedData.skills = parsedData.skills.join(", ");
      }
      Object.keys(parsedData).forEach((key) => setValue(key as keyof FormData, parsedData[key]));
      setPositionDescription(parsedData.positionDescription || "");
      if (parsedData.interviewQuestions) {
        parsedData.interviewQuestions.forEach((question: any) => addQuestion(question));
      }
      if (parsedData.locationObj) {
        setLocationObj(parsedData.locationObj);
        setValue("location", parsedData.locationObj.formattedAddress || "");
      }
    } else {
      addQuestion({ id: "2", question: "What's your name?" });
    }

    const handleUnload = () => {
      localStorage.removeItem("addPositionFormData");
    };
    window.addEventListener("beforeunload", handleUnload);

    return () => {
      window.removeEventListener("beforeunload", handleUnload);
    };
  }, [addQuestion, setValue]);

  useEffect(() => {
    const allowedRoutes = [
      "/sports-recruiting/team-needs/add-position/position-preview/preview",
    ];

    if (!allowedRoutes.includes(location.pathname)) {
      // Clear form data from localStorage if going to any route except allowed routes
      localStorage.removeItem("addPositionFormData");
    }
  }, [location.pathname]);

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    const { interviewQuestions, location, locationObj , ...restData } = data;
    const body = {
      ...restData,
      location,
      positionDescription: positionDescription.replace(regexForRemovingHTMLElements, ""),
    };
    await addSportsTeamNeeds(body);
    localStorage.removeItem("addPositionFormData");
    navigate('/sports-recruiting/team-needs');
    setIsLoading(false);
  };

  const handlePreview = () => {
    const previewData = {
      ...getValues(),
      positionDescription: positionDescription.replace(regexForRemovingHTMLElements, ""),
      locationObj
    };
    localStorage.setItem("addPositionFormData", JSON.stringify(previewData));
    navigate("/sports-recruiting/team-needs/add-position/position-preview/preview", { state: previewData });
  };

  return (
    <Row className={Styles.AddPositionMain}>
      <Col md={12}>
        <h2 className="graphik-medium f28 mb-4">Open Position</h2>
        <Form onSubmit={handleSubmit(onSubmit)}>
          <Row>
            <Form.Group as={Col} md="12" lg="4" controlId="positionTitle">
              <Form.Label className="mt-3 mb-2">Position</Form.Label>
              <Form.Control
                className={Styles.myPositionField}
                type="text"
                placeholder="Position Title"
                {...register("positionTitle", { required: "Position is required" })}
                isInvalid={!!errors.positionTitle}
              />
              {errors.positionTitle && <div className="text-danger">{errors.positionTitle.message}</div>}
            </Form.Group>
            <Form.Group as={Col} md="12" lg="4" controlId="experience">
              <Form.Label className="mt-3 mb-2">Experience</Form.Label>
              <Form.Control
                className={Styles.myPositionField}
                type="number"
                placeholder="Years of Experience"
                {...register("experience", { required: "Experience is required" })}
                isInvalid={!!errors.experience}
              />
              {errors.experience && <div className="text-danger">{errors.experience.message}</div>}
            </Form.Group>
            <Form.Group as={Col} md="12" lg="4" controlId="skills">
              <Form.Label className="mt-3 mb-2">Skills</Form.Label>
              <Form.Control
                className={Styles.myPositionField}
                type="text"
                placeholder="Comma separated skills"
                {...register("skills", {
                  required: "Skills are required",
                  setValueAs: (v) => typeof v === "string" ? v.split(",").map(skill => skill.trim()) : v,
                })}
                isInvalid={!!errors.skills}
              />
              {errors.skills && <div className="text-danger">{errors.skills.message}</div>}
            </Form.Group>
            <Form.Group as={Col} md="12" lg="4" controlId="location">
              <Form.Label className="mt-3 mb-2">Location</Form.Label>
              <LocationField
                placeholder="Location"
                showLabel={false}
                haveMarginVertical={false}
                locationObj={locationObj}
                setLocationObj={(place) => {
                  setLocationObj(place);
                  setValue("location", place?.formattedAddress || "", { shouldValidate: true });
                }}
              />
              {errors.location && <div className="text-danger">{errors.location.message}</div>}
              <input
                type="hidden"
                {...register("location", { required: "Location is required" })}
              />
            </Form.Group>
            <Form.Group as={Col} md="12" lg="4" controlId="season">
              <Form.Label className="mt-3 mb-2">Season</Form.Label>
              <Form.Control
                className={Styles.myPositionField}
                as="select"
                {...register("season", { required: "Season is required" })}
                isInvalid={!!errors.season}
              >
                <option value="">Select Season</option>
                <option value="2024-2025">2024-2025</option>
                <option value="2025-2026">2025-2026</option>
              </Form.Control>
              {errors.season && <div className="text-danger">{errors.season.message}</div>}
            </Form.Group>
            <Form.Group as={Col} md="12" lg="4" controlId="openings">
              <Form.Label className="mt-3 mb-2">Openings</Form.Label>
              <Form.Control
                className={Styles.myPositionField}
                type="number"
                placeholder="Number of Openings"
                {...register("openings", { required: "Openings are required" })}
                isInvalid={!!errors.openings}
              />
              {errors.openings && <div className="text-danger">{errors.openings.message}</div>}
            </Form.Group>
            <Form.Group as={Col} md="12" controlId="positionDescription">
              <Form.Label className="mt-3 mb-2">Position Description</Form.Label>
              <QuillEditorComponent
                value={positionDescription}
                setValue={(value) => {
                  setPositionDescription(value);
                  setValue("positionDescription", value, { shouldValidate: true });
                }}
                placeholder=""
                customClass="adjustTheFontSizeOfDescription"
              />
              {errors.positionDescription && <div className="text-danger">{errors.positionDescription.message}</div>}
            </Form.Group>
            <input
              type="hidden"
              {...register("positionDescription", { required: "Position description is required" })}
            />
            <Form.Group as={Col} md="12">
              <Form.Label className="mt-3 mb-2">Interview Questions</Form.Label>
              {interviewQuestionsFields.map((field, index) => (
                <Row className="d-flex align-items-center py-1" key={field.id}>
                  <Col lg={1} md={2} sm={2} xs={4} className="d-flex justify-content-start">
                    <Heading label={`Question ${index + 1}`} className="roboto-med f16 mb-0 oneline-text" />
                  </Col>
                  <Col lg={11} md={12} sm={12} xs={6} className="d-flex align-items-center justify-content-between">
                    <Form.Control
                      className={Styles.myPositionField}
                      type="text"
                      placeholder={`Question ${index + 1}`}
                      {...register(`interviewQuestions.${index}.question`, { required: true })}
                      isInvalid={!!errors.interviewQuestions?.[index]?.question}
                    />
                    <div onClick={() => removeQuestion(index)} className="px-3">
                      <RxCross1 className="cursor-pointer" />
                    </div>
                  </Col>
                </Row>
              ))}
              <Button
                variant="transparent"
                onClick={() => addQuestion({ id: `${Date.now()}`, question: "" })}
                icon={<IoAddOutline />}
                label="Add Question"
              />
            </Form.Group>
            <Row className="mt-5">
              <Col md={6}>
                <Button label="Preview" onClick={handlePreview} />
                <Button
                  label={!isLoading ? "Create" : "Creating"}
                  isLoading={isLoading}
                  type="submit"
                  className="ml-3"
                />
              </Col>
            </Row>
          </Row>
        </Form>
      </Col>
    </Row>
  );
};
export default AddPosition;
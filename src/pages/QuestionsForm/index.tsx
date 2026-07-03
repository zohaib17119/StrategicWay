import { useState } from "react";
import * as Yup from 'yup';
import './questionBox.css';
import { Button } from "react-bootstrap";
import { useParams, useNavigate } from "react-router-dom";

const QuestionsForm = () => {

    const navigate = useNavigate();

    const { id } = useParams();

    // Define the schema
    const validationSchema = Yup.object().shape({
        communicationskills: Yup.number().required('This field is required').min(0, 'Must be between 0 and 10').max(10, 'Must be between 0 and 10'),
        understandingneeds: Yup.number().required('This field is required').min(0, 'Must be between 0 and 10').max(10, 'Must be between 0 and 10'),
        repeatuselikelihood: Yup.number().required('This field is required').min(0, 'Must be between 0 and 10').max(10, 'Must be between 0 and 10'),
        overallsatisfaction: Yup.number().required('This field is required').min(0, 'Must be between 0 and 10').max(10, 'Must be between 0 and 10'),
    });

    const questions = [
        { id: "communicationskills", label: "Question 1", text: "How would you rate the clarity of the information Robi communicated to you?" },
        { id: "understandingneeds", label: "Question 2", text: "How well did Robi understand your needs and requirements?" },
        { id: "repeatuselikelihood", label: "Question 3", text: "How likely are you to use Robi's services again based on this experience?" },
        { id: "overallsatisfaction", label: "Question 4", text: "How satisfied are you with the overall experience of your conversation with Robi?" },
    ];

    const [formData, setFormData] = useState({});
    const [errors, setErrors] = useState({});


    const validateForm = async () => {
        try {
          await validationSchema.validate(formData, { abortEarly: false });
          setErrors({});
          return true;
        } catch (error) {
          if (error instanceof Yup.ValidationError) {
            const errorsObj = {};
            error.inner.forEach(err => {
              errorsObj[err.path] = err.message;
            });
            setErrors(errorsObj);
            return false;
          }
          throw error;
        }
      };
      

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({...prevData, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const isValid = await validateForm();
        if (isValid) {
            const dataShapeForApi = Object.entries(formData).map(([name, answer]) => ({
                name,
                answer:parseInt(answer as string)
            }));

            // Add the NPS question to the data shape
            dataShapeForApi.push({
              name: "nps",
              answer: parseInt(
                (formData as { repeatuselikelihood: string })
                  .repeatuselikelihood,
                10
              ),
            });

            // Proceed with form submission
            const response = await fetch(`${import.meta.env.VITE_APP_BASE_URL}/after-sales-response/save/form/response/${id}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(dataShapeForApi),
            });
            if (response.ok) {
                navigate('/thank-you');
            } else {
                alert("Something went wrong, please try again after some time");
            }
        }
    };       

    return (
        <>
            <div className="text-center mb-3">
                <h1 className="topBannerHeading">Answer the Following Questions</h1>
            </div>
            <form noValidate onSubmit={handleSubmit} className="googleFormsStyle">
                {questions.map(question => (
                    <div key={question.id} className="questionBox">
                        <label htmlFor={question.id}>{question.label}</label>
                        <label htmlFor={question.id}>{question.text}</label>
                        <input
                            type="number"
                            name={question.id}
                            value={formData[question.id] || ''}
                            onChange={handleChange}
                            placeholder={`Enter your answer on a scale of 0 to 10`}
                            required
                            className="questionInput"
                        />
                        {errors[question.id] && <p className="errorText">{errors[question.id]}</p>}
                    </div>
                ))}
                <Button type="submit" className="submitBtn">Submit</Button>
            </form>
        </>
    );
};

export default QuestionsForm;

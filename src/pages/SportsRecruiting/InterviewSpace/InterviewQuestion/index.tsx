import React from "react";
import "./InterviewQuestion.css";

const index = ({ interviewQuestions }) => {
  return (
    <div className="interview_que_main">
      {interviewQuestions?.enteredInterviewQuestions?.length > 0
        ? interviewQuestions?.enteredInterviewQuestions.map((e) => {
            return (
              <>
                <div className="question_wrapper mt-2">
                  <div className="chackbox_div">
                    <input type="checkbox" name="" id="" />
                  </div>
                  <div className="question_div">
                    <span>{e}</span>
                  </div>
                </div>
              </>
            );
          })
        : null}
    </div>
  );
};

export default index;

import { Card, Form } from "react-bootstrap";

import Styles from '../style.module.scss'
import Button from "src/components/common/Button";

const RenderOptions = ({ pollsData, answer, setAnswer, alreadyVoted, setAnswerId, inputRefs, addVote,submitLoader }) => {

    return (
        <section className="my-1">
            {pollsData?.options &&
                pollsData?.options.map((el, index) => (
                    <Card
                        className={`${Styles.poll_vote_options} shadow-sm mt-3`}
                        key={el._id}
                        id="vote-report"
                    >
                        <Card.Body className="d-flex align-items-center f20 graphik-reg">
                            <Form.Check
                                disabled={alreadyVoted}
                                type={pollsData.allow ? "checkbox" : "radio"}
                                id={`poll-vote-${index}`}
                                label={el.name}
                                name="poll-vote"
                                value={el.name}
                                checked={Array.isArray(answer) ? answer.find((elem) => elem.answerId === el._id) : answer === el.name}
                                ref={(input) => (inputRefs.current[index] = input)}
                                onChange={(event) => {
                                    if (pollsData.allow) {
                                        const newAnswers = answer ? [...answer] : [];
                                        if (event.target.checked) {
                                            newAnswers.push({ answer: event.target.value, answerId: el._id });
                                        } else {
                                            const index = newAnswers.findIndex((elem) => elem.answerId === el._id);
                                            if (index > -1) {
                                                newAnswers.splice(index, 1);
                                            }
                                        }
                                        setAnswer(newAnswers);
                                        setAnswerId(el._id);
                                    } else {
                                        setAnswer(event.target.value);
                                        setAnswerId(el._id);
                                    }
                                }}
                                className={Styles.poll_vote_radio}
                            />
                        </Card.Body>
                    </Card>
                ))}
            {pollsData?.options?.length && (
                <div className="d-grid gap-2">
                    {alreadyVoted ? (
                        <Button label={"Already Voted"} disabled />
                    ) : (
                        <Button
                            isLoading={submitLoader}
                            onClick={(event) => addVote(event)}
                            label={"Submit"}
                            customClasses={`mt-3 ${!answer ? "disabled-style" : ""}`}
                            style={{
                                height: "50px",
                                maxWidth: "484px",
                                fontSize: "20px",
                                cursor: !answer ? "not-allowed" : "pointer",
                                opacity: !answer ? 0.8 : 1,
                                background: !answer || alreadyVoted ? "#929292" : "",
                                border: !answer || alreadyVoted ? "2px solid #929292" : "",

                            }}
                            disabled={!answer}
                        />
                    )}
                </div>
            )}
        </section>
    );
};
export default RenderOptions;
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useEffect, useState, useRef, useCallback } from "react";
import html2pdf from 'html2pdf.js';

// Redux
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { useAuth } from "src/hooks/useAuth";

// Styles
import Styles from "./style.module.scss";

// Components
import { ListGroup, Dropdown } from "react-bootstrap";
import Card from "react-bootstrap/Card";
import BootstrapButton from "react-bootstrap/Button";
import ButtonGroup from "react-bootstrap/ButtonGroup";
import WorkspaceHeader from "src/components/WorkspaceHeader";
import {
  ComposedChart,
  CartesianGrid,
  YAxis,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  Tooltip,
  Legend
} from "recharts";

// Icons
import { IoIosArrowBack } from "react-icons/io";
import { BsFillBarChartLineFill } from "react-icons/bs";
import { BsFillPieChartFill } from "react-icons/bs";
import { BsBarChartSteps } from "react-icons/bs";
import { FiMoreHorizontal } from "react-icons/fi";
import { RootState, useAppSelector } from "src/store";
import SkeletonLoading from "src/components/SkeletonLoading";
import PollsLoader from "src/components/SkeltonLoaders/PollsLoader";
import PollCardLoader from "src/components/SkeltonLoaders/PollCardLoader";
import { useCustomEvent } from "@100mslive/react-sdk";
import RenderOptions from "./RenderOptions";
import { handlePollsDataEmpty } from "src/store/apps/workspace";
import { useDispatch } from "react-redux";

const PollView = () => {
  const navigate = useNavigate();
  const { pollId } = useParams();
  const [params] = useSearchParams();
  const workspace_id = params.get("workspace_id");

  const [answer, setAnswer] = useState(null);
  const [answerId, setAnswerId] = useState(null);
  const [alreadyVoted, setAlreadyVoted] = useState(null);
  const [loading, setLoading] = useState(false);
  const [chartType, setChartType] = useState("");
  const [isHostRole, setIsHostRole] = useState(false);
  const inputRefs = useRef([]);
  const [checkRender, setCheckRender] = useState({});
  const [submitLoader, setSubmitLoader] = useState(false)
  // pdf loader
  const [pdfLoading, setPdfLoading] = useState(false);
  const [pollEnded, setPollEnded] = useState(false);

  const CustomLabel = ({ x, y, value }) => {
    return (
      <text x={x} y={y} dy={-10} fill="#8884d8" textAnchor="middle">
        {value}
      </text>
    );
  };

  const {
    getPollById,
    addPollAnswer,
    PollEnded,
  } = useWorkspace();

  const pollsData = useAppSelector((state: RootState) => state.Workspace.pollsData);
  const status = useAppSelector((state: RootState) => state.Workspace.status);
  const workspace = useAppSelector((state: RootState) => state.Workspace.workspace);

    const { permission, user } = useAuth();
  const dispatch = useDispatch();

  const createPollEvent = useCallback(() => {
    getPollById(pollId)
  },
    [pollsData]
  );

  const { sendEvent: handlePollsUpdate } = useCustomEvent({
    type: "UPDATE_POLL_DATA",
    onEvent: createPollEvent,
  });

  useEffect(() => {
    if (pollsData?._id) {
      setCheckRender(pollsData)
    }
  }, [pollsData])

  const handleDownloadPDF = async () => {
    const pdfContent = document.getElementById("vote-report");
    if (!pdfContent) {
      console.error("Element with ID 'vote-report' not found.");
      return;
    }
    setPdfLoading(true);
    try {
      await html2pdf()
        .from(pdfContent)
        .set({
          margin: 1,
          filename: `vote-report-${pollId}.pdf`,
          image: { type: "jpeg" },
          html2canvas: { scale: 2 },
          jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
        })
        .save();
    } catch (error) {
      console.error("Error generating PDF:", error);
    } finally {
      setPdfLoading(false);
    }
  };

  const addVote = async (e) => {
    e.preventDefault();
    setSubmitLoader(true)
    // Payload for adding poll answer
    const body = {
      workspaceId: workspace_id,
      question: pollsData.question,
      allow: pollsData.allow,
      isDeleted: pollsData.isDeleted,
      answer: pollsData.anonymous ? "" : answer,
      answerId: answerId,
      pollId: pollId,
      userId: user._id,
      businessId: user.businessId,
      createdBy: user._id,
      updatedBy: user._id,
    };


    try {
      const pollsDataRes = await addPollAnswer(body);
      handlePollsUpdate(pollsDataRes);
    } catch (error) {
      console.error("Poll creation error:", error);
    }
    setSubmitLoader(false)
  };

  const renderChart = (data) => {
    if (chartType === "BAR") {
      return (
        <BarChart
          margin={{
            top: 5,
            bottom: 5,
          }}
          className="mx-auto"
          width={200}
          height={250}
          data={data}
        >
          <XAxis dataKey="name" />
          <Tooltip />

          <Bar className="m-2" barSize={60} dataKey="count" fill="#b51215">
            {data?.map((entry, index) => {
              return (
                <>
                  {/* <LabelList offset={30} dataKey="name" position="bottom" /> */}
                  <Cell key={`bar_cell_${index}`} fill={entry.color} />
                </>
              );
            })}
          </Bar>
        </BarChart>
      );
    } else if (chartType === "PIE") {
      return (
        <PieChart className="mx-auto" width={500} height={400}>
          <Pie
            data={data}
            cx={250}
            cy={170}
            labelLine={false}
            outerRadius={150}
            fill="#8884d8"
            dataKey="count"
          >
            {data?.map((entry, index) => (
              <Cell key={`pie-cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      );
    } else if (chartType === "VERTICAL_BAR") {
      return (
        <ComposedChart
          layout="vertical"
          width={400}
          height={350}
          data={data}
          margin={{
            top: 20,
            right: 20,
            bottom: 20,
            left: 20,
          }}
        >
          <CartesianGrid stroke="#f5f5f5" />

          <YAxis dataKey="name" type="category" scale="band" />
          <Tooltip />
          {/* <Legend /> */}

          <Bar
            dataKey="count"
            barSize={60}
            fill="#413ea0"
            label={{ position: "right" }}
          >
            {data?.map((entry, index) => (
              <Cell key={`bar-cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </ComposedChart>
      );
    }
    else {
      <RenderOptions pollsData={pollsData} answer={answer} setAnswer={setAnswer} alreadyVoted={alreadyVoted} setAnswerId={setAnswerId} inputRefs={inputRefs} addVote={addVote} submitLoader={undefined} />
    }
  };

  const verifyHostRole = () => {
    if (workspace && workspace?.host && workspace?.host === user._id) {
      setIsHostRole(true);
    } else if (workspace.workspacesession) {
      const session = workspace.workspacesession;

      // Get into participants array and find your user id to get role
      if (session.participants?.length) {
        const index = session.participants.findIndex(
          (participant) => participant._id === user._id
        );

        if (index > -1) {
          const role: string = session.participants[index].participantType;
          //  Check if the role is host, contributor or co-host, then show create poll button.
          if (
            role === "host" ||
            role === "contributors" ||
            role === "coHosts"
          ) {
            setIsHostRole(true);
          }
        }
      }
    }
  };

  const pollSubmittedView = () => {
    const colors = ["#b51215", "#2394ae", "#e9bd6d"];
    let totalVotes = 0;
    // Get total votes
    pollsData?.options?.forEach((el) => {
      totalVotes += el.count;
    });
    const data = pollsData?.options?.map((el, index) => {
      const color = colors[index % colors.length];
      return {
        name: el.name,
        count: el.count,
        color: color,
      };
    });

    return (
      <div className="elements-to-hide d-flex flex-column align-items-center justify-content-center">
        <ButtonGroup
          data-html2canvas-ignore="true"
          id="elementToRemove"
          className="align-self-end"
        >
          <BootstrapButton
            onClick={() => setChartType("BAR")}
            className={`${chartType === "BAR" ? "c-secondary" : "c-primary"}`}
            variant="outline-light"
          >
            <BsFillBarChartLineFill />
          </BootstrapButton>
          <BootstrapButton
            onClick={() => setChartType("PIE")}
            className={`${chartType === "PIE" ? "c-secondary" : "c-primary"}`}
            variant="outline-light"
          >
            <BsFillPieChartFill />
          </BootstrapButton>
          <BootstrapButton
            onClick={() => setChartType("VERTICAL_BAR")}
            className={`${chartType === "VERTICAL_BAR" ? "c-secondary" : "c-primary"
              }`}
            variant="outline-light"
          >
            <BsBarChartSteps />
          </BootstrapButton>
        </ButtonGroup>

        {renderChart(data)}
        {chartType && totalVotes > 0 && (
          <section className={`d-flex align-center py-2`} style={{ width: "200px" }}>
            {data?.map((el, index) => (
              <>
                <table className="table table-borderless">
                  <tbody>
                    <tr style={{ border: "none" }}>
                      <td className="pb-0" style={{ border: "none" }}>
                        <div
                          className="mx-auto p-2"
                          style={{
                            backgroundColor: el.color,
                            width: "20px",
                            height: "20px",
                            borderRadius: "50%",
                          }}
                        ></div>
                      </td>
                    </tr>
                    <tr style={{ border: "none" }}>
                      <td className="pb-0" style={{ border: "none" }}>
                        <span className="d-flex my-1 f14 align-items-center justify-content-center">
                          {(el.count / totalVotes) ? `${((el.count / totalVotes) * 100).toFixed()}%` : '0%'}
                        </span>
                      </td>
                    </tr>
                    <tr style={{ border: "none" }}>
                      <td className="pb-0" style={{ border: "none" }}>
                        <span className="d-flex my-1 f14 align-items-center justify-content-center">
                          {el.count ? `${el.count} votes` : '0 vote'}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </>
            ))}
          </section>
        )}
      </div>
    );
  };

  const checkIfAlreadyVoted = async () => {
    if (pollsData?.chartType) {
      setChartType(pollsData.chartType);
    }
    if (pollsData?.workspacePollsAnswer?.length) {
      // find vote of current user

      let findVote = pollsData.workspacePollsAnswer.find(
        (el) => el.userId?._id === user._id
      );

      // if vote found
      if (findVote) {
        setAlreadyVoted(true);
        // Set answer also.
        setAnswer(findVote.answer);
        // set value of radio button
        inputRefs.current.forEach((ref) => {
          if (ref?.value === findVote.answer) {
            ref.checked = true;
          }
        });
      } else {
        setAlreadyVoted(false);
        setAnswer(null);
      }
    }
  };

  const fetchData = async () => {
    setLoading(true);
    await getPollById(pollId)
  };


  const workspaceMenuOptions = () => {
    return (

      <Dropdown className={`m-0 justify-content-end`} placement="auto">
        <Dropdown.Toggle
          variant="transparent"
          id={`workspace_dropdown_options`}
          className="dropdown-qambar m-0 p-0 border border-0"
        >
          <FiMoreHorizontal
            className="c-gray"
            style={{ height: "27px", width: "27px" }}
          />
        </Dropdown.Toggle>

        <Dropdown.Menu
          className={`graphik-reg workspace_poll_menu`}
          align="end"
        >
          {((isHostRole &&
            alreadyVoted) || pollsData?.isEnded) &&
            pollsData?.workspacePollsAnswer.length > 0 && (
              <Dropdown.Item
                onClick={() => handleDownloadPDF()}
                className="f14"
              >
                Download results
              </Dropdown.Item>
            )}

          {pollsData?.isEnded === true ? (
            <Dropdown.Item
              onClick={handleReopenPoll}
              className="f14 c-secondary"
            >
              Reopen Poll
            </Dropdown.Item>
          ) : (
            <Dropdown.Item
              onClick={handleEndPoll}
              className="f14 c-secondary"
            >
              End poll
            </Dropdown.Item>
          )}
        </Dropdown.Menu>
      </Dropdown>
    );
  };
  const handleDataLoader = async () => {
    await checkIfAlreadyVoted();
    verifyHostRole();
    setLoading(false);
  }

  useEffect(() => {
    fetchData();
  }, [pollId]);

  useEffect(() => {
    if (pollsData?._id !== pollId) return;
    handleDataLoader()
  }, [pollsData?._id])

  useEffect(() => {
    return () => {
      dispatch(handlePollsDataEmpty())
    }
  }, [])

  const handleEndPoll = async () => {
    await PollEnded(pollId, { isEnded: true });
    setPollEnded(true);
    navigate(`/workspacesfile/workspacepoll?workspace_id=${workspace_id}`);
  }
  const handleReopenPoll = async () => {
    await PollEnded(pollId, { isEnded: false });
    setPollEnded(true);
    navigate(`/workspacesfile/workspacepoll?workspace_id=${workspace_id}`);
  }
  return (
    <div>
      <WorkspaceHeader />

      <div style={{ maxWidth: "943px" }} className="mx-auto">
        <section className="d-flex justify-content-end mt-3 px-3">
          <button
            onClick={() => navigate(`/workspacesfile/workspacepoll?workspace_id=${workspace_id}`)}
            type="button"
            className="c-primary mx-2 mb-4 d-flex align-items-center"
          >
            <IoIosArrowBack className="f20" />
            <span className="f20 graphik-medium">More polls</span>
          </button>
        </section>


        <section className={`${Styles.poll_ans_card} p-5`} id="vote-report">
          <SkeletonLoading
            loaded={!loading}
            loader={<PollCardLoader />}>
            {pollsData?.isEnded === false && (
              <div className="poll_ans_heading_cont d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center f28 graphik-medium">
                  <h3>Poll:</h3>
                  <h3 className="mx-2">{pollsData?.question}</h3>
                </div>

              </div>
            )}
            {
              isHostRole && (
                <div className="text-end">
                  {workspaceMenuOptions()}
                </div>
              )
            }


            {alreadyVoted && answer && (
              <div className="d-flex align-items-center elements-to-hide">
                <h5 className="f16">Your Vote:</h5>
                <h5 className="mx-2 f16">{answer}</h5>
              </div>
            )}


            {!(alreadyVoted || pollsData?.isEnded === true) && (
              <RenderOptions
                pollsData={pollsData}
                answer={answer}
                setAnswer={setAnswer}
                alreadyVoted={alreadyVoted}
                setAnswerId={setAnswerId}
                inputRefs={inputRefs}
                addVote={addVote}
                submitLoader={submitLoader}
              />
            )}

            {(alreadyVoted || pollsData?.isEnded === true) && (
              pollSubmittedView()
            )}


            {/* {(isHostRole && alreadyVoted) || (isHostRole && pollsData?.isEnded) ? pollSubmittedView() : renderOptions()} */}


            {pollsData?.anonymous === true ?
              ((isHostRole && alreadyVoted) || (isHostRole && pollsData?.isEnded)) && (
                <Card className="my-3 p-3">
                  <Card.Title className="text-center p-2">Vote Report</Card.Title>
                  <ListGroup.Item className="d-flex p-2 justify-content-between">
                    <h5 className="fw-bold f15">Vote</h5>
                    <h5 className="fw-bold f15">Total Count</h5>
                  </ListGroup.Item>
                  <div style={{ overflow: "auto" }}>
                    <ListGroup className="mb-2" style={{ maxHeight: "200px", overflowY: "auto" }}>
                      {pollsData?.options?.map((option, index) => (
                        <ListGroup.Item
                          className="d-flex justify-content-between border border-top-0 rounded-0"
                          key={`option-${index}`}
                        >
                          <span className="f12">{option.name}</span>
                          <span className="f12">{option.count}</span>
                        </ListGroup.Item>
                      ))}
                    </ListGroup>
                  </div>
                </Card>
              )
              :
              ((isHostRole && alreadyVoted) || (isHostRole && pollsData?.isEnded)) && (
                <Card className="my-3 p-3" >
                  <Card.Title className="text-center p-2">Vote Report</Card.Title>
                  <ListGroup.Item className="d-flex p-2 justify-content-between">
                    <h5 className="fw-bold f15">User</h5>

                    <h5 className="fw-bold f15">Vote</h5>
                  </ListGroup.Item>
                  <div style={{ overflow: "auto" }}>
                    <ListGroup
                      className="mb-2"
                      style={{ maxHeight: "200px", overflowY: "auto" }}
                    >
                      {pollsData?.workspacePollsAnswer?.map((vote, index) => (
                        <ListGroup.Item
                          className="d-flex justify-content-between border border-top-0 rounded-0"
                          key={`ans-${index}`}
                        >
                          <span className="f12">{`${vote.userId?.firstName} ${vote.userId?.lastName}`}</span>

                          <span className="f12">{vote.answer || "-"}</span>
                        </ListGroup.Item>
                      ))}
                    </ListGroup>
                  </div>
                </Card>
              )
            }

          </SkeletonLoading>
        </section>


      </div>
    </div>
  );
};

export default PollView;


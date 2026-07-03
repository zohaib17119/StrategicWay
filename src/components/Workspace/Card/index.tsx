import Card from "react-bootstrap/Card";
import { useCallback, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  BarChart,
  Bar,
  ComposedChart,
  CartesianGrid,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import "./style.scss";
import { Dropdown } from "react-bootstrap";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { useCustomEvent } from "@100mslive/react-sdk";
import html2pdf from "html2pdf.js";

interface IWorkspacePollCard {
  pollData: {
    question: string;
    options: [
      {
        name: string;
        image_url: string;
        count: number;
      }
    ];
    workspaceId: string;
    _id?: string;
    chartType?: string;
    isEnded?: boolean;
  };
  isEnded?: boolean;
  height?: number | string;
  width?: number | string;
  fetchPolls?: (param: boolean) => void;
}

const WorkspacePollCard = ({ pollData, height, width, fetchPolls }: IWorkspacePollCard) => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [pollEnd, setPollEnd] = useState(pollData.isEnded);
  const [pdfLoading, setPdfLoading] = useState(false);
  const {
    PollEnded,
    getPolls,
  } = useWorkspace();
  const pollId = pollData._id;
  const workspace_id = params.get("workspace_id") ?? params.get("id");

  const handleEndPoll = async () => {
    await PollEnded(pollId, { isEnded: true }).then(() => {
      fetchPolls(true);
    });
    setPollEnd(true);
  };

  const handleReopenPoll = async () => {
    await PollEnded(pollId, { isEnded: false }).then(() => {
      fetchPolls(true);
    });
    setPollEnd(false);
  };
  // Real-time poll update event handler
  const handlePollUpdate = useCallback(() => {
    fetchPolls(true);
  }, [pollData]);
  
  useCustomEvent({
    type: "UPDATE_POLL_DATA",
    onEvent: handlePollUpdate,
  });
  
  const gotoPoll = () => {
    navigate(`/workspacesfile/workspacepoll/${pollData._id}?workspace_id=${workspace_id}`);
  };
  const calculateVotes = (arr) => {
    if (!arr) return 0;

    let total = 0;
    arr.forEach((answer) => {
      total += answer.count;
    });
    return total;
  };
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
  const renderChart = () => {
    const colors = ["#b51215", "#2394ae", "#e9bd6d"];
    const data = pollData?.options?.map((el, index) => {
      const color = colors[index % colors.length];
      return {
        name: el.name,
        count: el.count,
        color: color,
      };
    });

    if (pollData.chartType === "VERTICAL_BAR") {
      return (
        <ComposedChart layout="vertical" width={200} height={130} data={data} onClick={gotoPoll} >
          <CartesianGrid stroke="#f5f5f5" />
          <YAxis dataKey="name" type="category" scale="band" />
          <Bar
            dataKey="count"
            barSize={60}
            fill="#413ea0"
            label={{ position: "right" }}
         
          >
            {data?.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </ComposedChart>
      );
    } else if (pollData.chartType === "BAR") {
      return (
        <BarChart
          margin={{
            top: 5,
            bottom: 5,
          }}
          width={200}
          height={130}
          data={data}
          style={{ borderBottom: '2px solid black', width: "100%" }}
          onClick={gotoPoll}
        >
          <Bar className="m-2" barSize={60} dataKey="count" fill="#b51215">
            {data?.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      );
    } else {
      return (
        <PieChart width={200} height={130} onClick={gotoPoll}>
          <Pie
            data={data}
            cx={90}
            cy={60}
            labelLine={true}
            outerRadius={60}
            fill="#8884d8"
            dataKey="count"
          >
            {data?.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      );
    }
  };

  const workspaceOptions = () => {
    return (
      <Dropdown className={`m-0 justify-content-end poll-dropdown`} placement='auto'>
        {/* <Dropdown.Toggle variant="transparent" id={`workspace_dropdown_options`} className="dropdown-qambar m-0 p-0 border border-0">
          <FiMoreHorizontal />
        </Dropdown.Toggle> */}
        <Dropdown.Menu className={`graphik-reg workspace_poll_menu`} align="end">
          <Dropdown.Item className="f14" onClick={() => handleDownloadPDF()}>Download results</Dropdown.Item>
          {pollEnd ? (
            <Dropdown.Item onClick={handleReopenPoll} className="f14 c-secondary">Reopen Poll</Dropdown.Item>
          ) : (
            <Dropdown.Item onClick={handleEndPoll} className="f14 c-secondary">End poll</Dropdown.Item>
          )}
        </Dropdown.Menu>
      </Dropdown>
    );
  };

  return (
    <Card style={{ height: height, width: width }} border="grey" className={`mb-3 workspace_poll_card border border-0 ${pollEnd ? 'workspace_poll_card_ended' : ''}`} id="vote-report">
      <div className="p-2">{renderChart()}</div>
      <Card.Body className={`px-1 py-1 chart-border`}>
        <div className="d-flex align-items-center justify-content-between">
          <div className="PollName">Poll: {pollData?.question}</div>
          {workspaceOptions()}
        </div>
        <div className="PollVotes"> Votes: <span>{calculateVotes(pollData?.options)}</span></div>
      </Card.Body>
    </Card>
  );
};

export default WorkspacePollCard;
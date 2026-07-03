import  { useEffect, useState } from "react";
import { Table } from "react-bootstrap";
import Styles from './styles.module.scss';
import { useTranscript } from 'src/hooks/form/useTranscript';
import Heading from "src/components/common/Heading";
import { Spinner } from "react-bootstrap";

const Transcript = ({transcript_id, fullTranscript = ""}) => {
  const t_id = transcript_id;
  const { getTranscriptById, transcriptStore: { transcript, status } } = useTranscript();
  const [transcriptData, setTranscriptData] = useState(null);

  useEffect(() => {
    if(t_id === undefined) return setTranscriptData(null);
    if (t_id) {
      getTranscriptById(t_id);
    }
  }, [t_id]);

  useEffect(() => {
    if (transcript && t_id) {
      setTranscriptData(transcript);
    }
  }, [transcript,t_id]);

  if (status === 'pending') {
    return (
      <div className="d-flex justify-content-center mt-2">
        <Spinner animation="border" />
      </div>
    )
  }

  if (status === 'error') {
    return <div>Error loading transcript</div>;
  }


  return (
    <>
    {transcriptData && !fullTranscript?.length ?(
      <div className={Styles.AddScrollbarInTable}>
        <Table hover className="mt-4">
          <thead></thead>
          <tbody>
            {transcriptData?.meta?.split('\n').map((line, index) => {
              const isRobi = line.startsWith('AI:');
              return (
                <tr key={index}>
                  <td className={isRobi ? "c-secondary" : "c-gray"}>{isRobi ? "Robi" : "Customer"}</td>
                  <td>{line.replace(/^AI: |^User: /, '')}</td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      </div>
    ):(
      ''
    )}
    {
      fullTranscript?.length
      ?
      <div className={Styles.AddScrollbarInTable}>
        <Table hover className="mt-4">
          <thead></thead>
          <tbody>
            {fullTranscript?.split('\n').map((line, index) => {
              const isRobi = line.startsWith('AI:');
              return (
                <tr key={index}>
                  <td className={isRobi ? "c-secondary" : "c-gray"}>{isRobi ? "Robi" : "Customer"}</td>
                  <td>{line.replace(/^AI: |^User: /, '')}</td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      </div>
      :
      ''
    }
    {
      !fullTranscript && !transcriptData ?
      <Heading className="graphik-light c-gray d-flex justify-content-center mt-2" label={"No Transcript Found"} variant="heading4" />
      :
      ''
    }
    </>
  );
};

export default Transcript;

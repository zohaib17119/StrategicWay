import Styles from "./styles.module.scss";
import global from "src/global.module.scss";
import Heading from 'src/components/common/Heading';
import { Trimmer } from "src/utils/trimmer";
import moment from "moment";
import { Row, Col } from 'react-bootstrap';
import RenderAvatar from "../RenderAvatar";

function WorkspaceCard(props: any) {
  return (
    <div
      className={`${Styles.workspaceCard} ${global.grayBox} ${props?.selectedWorkspace?._id == props?._id ? Styles.selectedWorkspace : 'bg-none'}`}
      onClick={() => props?.setSelectedWorkspace(props)} >
      <Row>
        <Col md={2}>
          <RenderAvatar
            image={props?.workspaceImage}
            name={`${props.title}`}
            size="m-small"
            customClass={Styles.workspaceImage}
          />
        </Col>
        <Col md={7}>
          <Row className="mt-1">
            <Col md={12}>
              <Heading label={Trimmer(props.title, 22)} className={Styles.heading} />
            </Col>
            <Col md={12}>
              <Heading label={Trimmer('This is a demo workspace for april 2024 This is a demo workspace for april 2024', 40)} className={Styles.subHeading} />
            </Col>
          </Row>
        </Col>
        <Col md={3}>
          <div className="mt-2 text-center">
            <Heading label={moment(props?.createdAt).format('MMM-DD-YYYY')} className={Styles.normalText} />
            <Heading label={moment(props?.createdAt).format("h:mm A z")} className={Styles.normalText} />
          </div>
        </Col>
      </Row>
    </div>
  );
}
export default WorkspaceCard;

import { Col, Row } from "react-bootstrap";
import Styles from "./styles.module.scss";

interface IColoredBox {
    color: string;
    name: string;
}

const ColoredBox = ({ color, name }:IColoredBox) => (
    <Row className="align-items-center">
        <Col md={3} className="mb-2">
            <div
                className={`${Styles.colored_box_container}`} style={{ backgroundColor: color, }}
            ></div>
        </Col>
        <Col md={9} className="mb-2">
            <p className={Styles.colored_box_text}>{name}</p>
        </Col>
    </Row>
);

export default ColoredBox;

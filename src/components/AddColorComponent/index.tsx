import Styles from "./styles.module.scss";
import { Row, Col } from "react-bootstrap";
const AddColorBox = ({ onClick }) => {
  return (

 
  <Row className="align-items-center">
  <Col md={5} className="mb-2 p-0 d-flex justify-content-center">
  <div className={Styles.addColorBox} onClick={onClick}>
  <div className={Styles.plusIcon}><span >+</span></div>
  </div>
  </Col>
  <Col md={7} className="mb-2 p-0">
  <p className={Styles.addColorText}>Add Color</p>
  </Col>
</Row>
  )
}

export default AddColorBox

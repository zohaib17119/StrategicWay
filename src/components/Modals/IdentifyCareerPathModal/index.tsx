import { useState } from "react";
import { Modal, Row, Col } from "react-bootstrap";
import Heading from "src/components/common/Heading";
import Styles from "./styles.module.scss";
import Search from "src/components/common/Search";
import { useNavigate } from "react-router-dom";
import CareerPathRobiLoaderModal from "../CareerPathRobiLoaderModal";
import { useGetCategoriesQuery } from "src/Services/RTK/CategoriesService";
import { useAuth } from "src/hooks/useAuth";

import Button from 'src/components/common/Button'

const IdentifyCareerPathModal = ({ show, onHide }) => {
    const { permission } = useAuth()
    const { data: categories = [] } = useGetCategoriesQuery({ isAdmin: !!permission?.BCSAdmin },{ refetchOnMountOrArgChange: false });
    const [RobiLoaderModal, setRobiLoaderModal] = useState(false)
    const [searchValue, setSearchValue] = useState('');

    const navigate = useNavigate()
    const handleChange = (e: any) => {
        setSearchValue(e?.target?.value)
    };


    const handleUnsure = () => {
        setRobiLoaderModal(true);
        onHide()
    }

    return (<>
        <Modal
            show={show}
            onHide={() => onHide()}
            aria-labelledby="contained-modal-title-vcenter"
            centered
            dialogClassName={Styles.AddGoalModal}
            contentClassName={Styles.AddGoalModalBody}
            scrollable
            size="lg"
            className="rounded-5"
        >
            <Row className="p-0 m-0">
                <Col className="p-0 m-0">
                    <Heading label="Identify Career Path" variant="heading3" customClasses="graphik-semibold" />
                </Col>
            </Row>
            <Row className="p-0 m-0 mb-5">
                <div className="my-3 m-0 p-0">
                    <Search placeholder="Search"
                        size="x-small"
                        buttonDisable={searchValue?.length > 2 ? false : true}
                        buttonFunc={() => navigate(`/careerpath/career-recommendations?search=${searchValue}`)}
                        variant="search1"
                        onChange={handleChange} />
                </div>
            </Row>
            <Row className="mt-2 p-0 m-0">
                <Col className={` ${Styles.ActionButtonWrapper} p-0 m-0`}>
                    <label className={Styles.CheckBoxMain} htmlFor="">
                        <input type="checkbox" />
                        <span>
                            i'm open to other career opportunities
                        </span>
                    </label>
                    <Button
                        label="Confirm"
                        onClick={() => navigate(`/careerpath/career-recommendations?search=${searchValue}`)}
                        variant="filled"
                        color="primary"
                        disable={searchValue?.length > 2 ? false : true}
                    />
                    <Button
                        label="I'm unsure"
                        onClick={() => handleUnsure()}
                        variant="filled"
                        color="secondary"
                    />
                </Col>
            </Row>
        </Modal>
        <CareerPathRobiLoaderModal show={RobiLoaderModal} onHide={() => setRobiLoaderModal(false)} />
    </>

    )
}

export default IdentifyCareerPathModal
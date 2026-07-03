import React from "react";
import Styles from "./styles.module.scss"
import { Col, Row } from "react-bootstrap";

const FileCardLoader = ({ count = 6 }: { count?: number }) => (
    <Row className={Styles.cardLoaderGrid}>
        {Array.from({ length: count }).map((_, idx) => (
            <Col key={idx} xs={12} sm={6} md={4} lg={4} className={Styles.cardLoaderCol}>
                <div key={idx} className={Styles.cardSkeleton}>
                    <div className={Styles.skeletonIcon} />
                    <div className={Styles.skeletonTitle} />
                    <div className={Styles.skeletonLine} />
                    <div className={Styles.skeletonLineShort} />
                    <div className={Styles.skeletonButton} />
                </div>
            </Col>

        ))}
    </Row>
);

export default FileCardLoader;
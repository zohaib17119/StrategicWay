
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import { useState } from 'react';
import { Modal, Button } from 'react-bootstrap';
import Styles from './Components/PlayersVideoCard/styles.module.scss';
import { PiPlayCircleBold } from 'react-icons/pi';

const PlayersVidoesViewCard = ({ favoriteFiles, workspace_id, playerVideos }) => {
    const [showModal, setShowModal] = useState(false);
    const [modalData, setModalData] = useState(null);

    const handleOpenModal = (data) => {
        setModalData(data);
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setModalData(null);
    };

    if (favoriteFiles?.length) {
        return (
            <div className="mt-2 pt-2">
                <div className=" w-100">
                    <div className='row'>
                        {playerVideos?.data?.links?.length > 0 ? (
                            playerVideos.data.links.map((item, index) => (
                                <div className="col-lg-4 col-md-6 col-12" key={index}>
                                    <div className={`card ${Styles.videoCard}`} onClick={() => handleOpenModal(item)}>
                                        <div className={Styles.videoThumb}>
                                            <div className={Styles.videoIconContainer}>
                                                <PiPlayCircleBold className={Styles.videoIcon} />
                                            </div>
                                            <img fetchPriority="high" decoding="async"src={item.thumbnail} alt="" />
                                        </div>
                                        <div className={`card-body ${Styles.footer}`}>
                                            <h5 className={` ${Styles.file_name}`}>{item.headline}</h5>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            
                            <h5 className='text-center'>This player videos are not available</h5>
                            
                        )}
                    </div>
                </div>
                {showModal && modalData && (
                    <Modal show={showModal} onHide={handleCloseModal} size="lg" centered>
                        <Modal.Header closeButton>
                            <Modal.Title>{modalData.headline}</Modal.Title>
                        </Modal.Header>
                        <Modal.Body>
                            <div className={Styles.videoContainer}>
                                <iframe
                                    width="100%"
                                    src={modalData.direct_lnik}
                                    title={modalData.headline}
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                    className={Styles.videoIframe}
                                ></iframe>
                            </div>
                        </Modal.Body>
                        <Modal.Footer className='justify-content-between'>

                            <p className={Styles.date}>{new Date(modalData.date).toLocaleDateString()}</p>
                            <Button variant="secondary" onClick={handleCloseModal}>
                                Close
                            </Button>
                        </Modal.Footer>
                    </Modal>
                )}
            </div>
        );
    }
    return null;
};

export default PlayersVidoesViewCard;
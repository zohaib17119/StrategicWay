import { useState } from 'react';

import Modal from 'react-bootstrap/Modal';
import { useCommunity } from 'src/hooks/form/useCommunity';
import { IPost } from 'src/types/post';
import { FiCamera } from 'react-icons/fi';
import Styles from './styles.module.scss'
import uploadToCloudinary from "src/utils/cloudinary";
import TextArea from '../common/TextArea';
import { FaTimes } from 'react-icons/fa';
import { useLocation } from 'react-router-dom';
import { useFeed } from 'src/hooks/form/useFeed';
import Button from "src/components/common/Button";
const pdfIcon = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/PDF.png'
const mp4Icon = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/mp4Icon.png'
interface ICreateNewPostModal {
    show: boolean;
    setShow: (param: boolean) => void;
    setLoading?: (value: boolean) => void;
}

const CreateNewPostModal = ({ setLoading, show, setShow }: ICreateNewPostModal) => {
    const { pathname } = useLocation();
    const videoSupportedFormats = ["video/mp4"];
    const photoSupportedFormats = ["image/png", "image/gif", "image/jpeg"]
    const [filesSelect, setFilesSelect] = useState<string[] | []>([]);
    const { addPost, store: { status } } = useFeed()
    const {
        postForm: {
            control,
            handleSubmit
        },
    } = useCommunity(null)

    const onSubmit = async (data: IPost) => {
        let newData = {
            ...data,
            type: "PHOTO" as any
        }
        let attachment_array = [];
        for (const file of filesSelect) {
            const response = await uploadToCloudinary(file);
            const filetype = (file as any)?.type?.split('/')[0];
            const url = response.url;
            attachment_array = [...attachment_array, { url, filetype }];
        }
        newData.meta.attachment = attachment_array
        if (pathname.includes('resource-group-page')) {
            newData['resourceGroupId'] = pathname.split('/')[pathname.split('/').length - 2]
        }
        await addPost(newData)
        setShow(false);

    }

    const handleClose = () => {
        setShow(false);
    }

    const allFiles = (e) => {
        const files = e.target.files
        setFilesSelect([...filesSelect, ...files]);
    };

    const deSelectFile = (file: any) => {
        setFilesSelect((oldArray: any) => {
            return oldArray.filter((i: any) => i !== file)
        })
    }


    return (
        <Modal
            show={show}
            onHide={handleClose}
            centered
            dialogClassName={`${Styles.width_550}`}
            contentClassName={`${Styles.modalBody}`}
        >
            <Modal.Header closeButton>
                <Modal.Title>Create Post</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className={`${Styles.postInput}`}>
                        <TextArea variant='heightfiftypx' control={control} name="title" required={true} placeholder="What's happening" />
                    </div>
                    <div >
                        <label htmlFor="uploadimg" className={`${Styles.fileUpload}`}>
                            <FiCamera />
                            <p className="fw-bold">Add Photos</p>
                            <span className="text-secondary">or drag and drop here</span>
                            <input
                                type="file"
                                id="uploadimg"
                                multiple
                                accept={videoSupportedFormats.concat(photoSupportedFormats).join(',')}
                                onChange={allFiles}
                                className={Styles.customFile}
                            />
                        </label>
                    </div>
                    <div className={Styles.selected_files_main}>
                        {filesSelect?.map((elem: any, index: number) => {
                            return (
                                <div className={Styles.uploadedImg_div} key={index}>
                                    <img fetchPriority="high" decoding="async"className={Styles.uploadedImg_view} src={elem?.name?.split('.')[1] === 'pdf' ? pdfIcon : typeof elem === 'string' ? elem : elem.type.startsWith('video/') ? mp4Icon : URL.createObjectURL(elem)} />
                                    <FaTimes onClick={() => deSelectFile(elem)} />
                                    {
                                        elem?.name?.split('.')[1] === 'pdf' ? <p className="f12 pl-5"> {elem.name && elem.name} </p> : ''
                                    }
                                </div>
                            );
                        })}
                    </div>
                    <div className={Styles.uploadPostBtn}>
                        <Button label='Post' type='submit' customClasses={`${Styles.postBtn}`} isLoading={status === "pending" ? true : false} />
                    </div>
                </form>
            </Modal.Body>
        </Modal>
    )
}

export default CreateNewPostModal;
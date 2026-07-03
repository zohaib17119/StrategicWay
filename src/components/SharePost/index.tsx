import { useState } from "react";
import { Modal } from "react-bootstrap";
import TextArea from "../common/TextArea";
import Post from "../Post";
import communityService from "../../Services/community.service"
import { RiShareForwardLine } from "react-icons/ri";
import Button from "../common/Button";

interface ISharePost {
  originalPost: any;
  show: boolean;
  setShow: any;
  getPosts?: () => void;
}

function SharePost(props: ISharePost) {
  const [postText, setPostText] = useState("");

  const handleClose = () => props.setShow(false);

  return (
    <Modal
      show={props.show}
      onHide={handleClose}
      centered
      contentClassname="rounded-5"
    >
      <Modal.Header closeButton>
        <Modal.Title>
          <p className="fw-semibold fs-2">Share Post</p>
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <TextArea
          placeholder="Share your thoughts"
          value={postText == "" ? undefined : postText}
          onChange={(e) => setPostText(e.target.value)}
        />

        <div>
          {/* @ts-ignore: Ignoring TSLint Warnings */}

          <Post {...props.originalPost} />
        </div>
      </Modal.Body>

      <Modal.Footer>
        <Button
          label="Share"
          iconLocation="after"
          icon={<RiShareForwardLine className="f28" />}
          onClick={async () => {
            const res = await communityService.add({
              title: postText,

              type: "SHARED",

              postId: props.originalPost._id,
            });

            props.setShow(false);

            props.getPosts();
          }}
        />
      </Modal.Footer>
    </Modal>
  );
}

export default SharePost;

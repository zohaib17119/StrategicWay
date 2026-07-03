import { useEffect } from "react";
import RenderAvatar from "../common/RenderAvatar";

const WorkSpaceCustomToast = ({ image, name, message, onClose, duration = 4000 }) => {
    useEffect(() => {
      const timer = setTimeout(() => { onClose?.(); }, duration);
      return () => clearTimeout(timer);
    }, [duration]);

  return (
    <div className="d-flex gap-2" >
      <RenderAvatar
        varaint="round"
        size="m-small"
        image={image}
        name={name}
        customClass="avatar-cover"
      />
      <div>
        <p className="c-primary f18 graphik-semibold">{name}</p>
        <p className="c-secondary f14 graphik-semibold ">{message}</p>
      </div>
    </div>
  );
};

export default WorkSpaceCustomToast;
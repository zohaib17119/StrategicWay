import Button from "../common/Button"
import Styles from "./styles.module.scss"
import RenderAvatar from "../common/RenderAvatar";
import { Link } from "react-router-dom";
interface ISingleConnection {
  connectionName?: string;
  connectionRole?: string;
  connectionImg?: string;
  userID?: string;
}
const SingleConnection = ({ userID,connectionName, connectionRole, connectionImg }: ISingleConnection) => {
  return (
    <>
      <div className={`d-flex justify-content-between ${Styles.SingleConnection}`} >
        <div className={`d-flex align-items-center `}>
        <Link to={`/community/profile/${userID}`}>
            <RenderAvatar
                image={connectionImg}
                name={connectionName}
                varaint="round"
                size="small"
            />
          </Link>
          <p className={Styles.connectionName}>{connectionName}</p>
        </div>
        <div className="d-flex align-items-center">
          <p>{connectionRole} </p>
          <div>
            <Button label="Message" variant="outlined" />
          </div>
        </div>
      </div>
    </>
  )
}

export default SingleConnection
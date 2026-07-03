import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Styles from "./styles.module.scss";

function WorkspaceAvatarsLoader(props: {
    height?: number | null, // 70 default
    width?: number | null, // 70 default 
}) {

    return (
        <>
            {[...Array(30)].map((el, i) => {
                return (
                    <div className={Styles.loader} key={i}>
                        <Skeleton circle={true} width={props.width ? props.width : 70} height={props.height ? props.height : 70} />
                    </div>
                );
            })}

        </>
    );
}

export default WorkspaceAvatarsLoader;

import global from "../../../global.module.scss";
import Styles from "./styles.module.scss";
import { domainConfig } from "src/hooks/useDomainConfig";
const logo = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/Logo.png";
import RenderAvatar from "../RenderAvatar";

function TransactionList(props: any) {
  return (
    <div className={`${Styles.trxList} ${global.dflexCenter} `}>
      <div className={`${global.dflexCenter} flex-nowrap`}>
        <div className={Styles.trxName}>
          <RenderAvatar
            image={props?.sender[0]?.profilePicUrl}
            name={
              props?.sender[0]?.firstName + " " + props?.sender[0]?.lastName
            }
            varaint="round"
            size="small"
          />
        </div>
        <div className={Styles.trxContent}>
          <h2>
            {props?.sender[0]?.firstName + " " + props?.sender[0]?.lastName}
          </h2>
          <p className={Styles.transactionType}> {props.type} </p>
        </div>
      </div>
      <div className={Styles.trxPoints}>
        <h4> {props.amount}</h4>
      </div>
      <div
        className={`${global.dflexCenter} flex-nowrap justify-content-between`}
      >
        {props.type === "withdrawal" ||
          props.type === "purchase" ||
          props.type === "campaing" ? (
          <>
            <div className={Styles.trxContent}>
              <h2>{domainConfig.brandName}</h2>
              <p className={Styles.date}>
                {new Date(props.createdAt).toLocaleString()}{" "}
              </p>
            </div>
            <div style={{ marginInline: "5px" }} className={`${Styles.trxName} ${Styles.culturelogo} `}>
              <RenderAvatar
                image={logo}
                name={domainConfig.brandName}
                varaint="round"
                size="small"
              />
            </div>
          </>
        ) : (
          <>
            <div className={Styles.trxContent}>
              <h2>
                {props?.receiver[0]?.firstName +
                  " " +
                  props?.receiver[0]?.lastName}
              </h2>
              <p className={Styles.date}>
                {new Date(props.createdAt).toLocaleString()}
              </p>
            </div>
            <div style={{ marginInline: "5px" }} className={Styles.trxName}>
              <RenderAvatar
                image={props?.receiver[0]?.profilePicUrl}
                name={
                  props?.receiver[0]?.firstName +
                  " " +
                  props?.receiver[0]?.lastName
                }
                varaint="round"
                size="small"
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default TransactionList;

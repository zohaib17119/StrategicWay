import React from "react";
import Heading from "../Heading";
import Styles from "./styles.module.scss";
import RenderAvatar from "../RenderAvatar";

interface IRecentTransactionProps {
  transaction: any;
}
function RecentTransaction({ transaction }: IRecentTransactionProps) {
  return (
    <div className={Styles.recentTransactionBox}>
      <Heading label='Recent Transaction' variant="heading5" />

      {transaction?.transact ?
        <div className={Styles.points}>
          <RenderAvatar
                image={transaction?.senderUser?.profilePicUrl}
                varaint="round"
                name={`${transaction?.senderUser?.firstName} ${transaction?.senderUser?.lastName}`}
                size="medium-2"
              />
          <div className={Styles.amount}>
            <Heading label='Amount' variant="heading4" />
            <div className={Styles.dotLines}>
              <span></span>
              <span></span>
              <span className={Styles.center}>
                <img fetchPriority="high" decoding="async"loading="lazy" src="assets-qa/images/arrows center.svg" alt="" />
              </span>
              <span></span>
              <span className={Styles.last}></span>
            </div>
            <Heading label={transaction?.transact?.amount + ' Points'} variant="heading4" />
          </div>
          <RenderAvatar
                image={transaction?.recieverUser?.profilePicUrl}
                varaint="round"
                name={`${transaction?.recieverUser?.firstName} ${transaction?.recieverUser?.lastName}`}
                size="medium-2"
              />
          {/* <div className={`${global.roundImg} ${global.roundImg70}`}>
            <img fetchPriority="high" decoding="async"loading="lazy" src={transaction?.recieverUser?.profilePicUrl} alt="" className={global.fullImg} />
          </div> */}
        </div> : "No Transaction Found!"}

    </div>
  );
}

export default RecentTransaction;

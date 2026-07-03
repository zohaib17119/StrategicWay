import React from 'react';
import Styles from './styles.module.scss';
import Button from 'src/components/common/Button';
interface BillingData {
    name: string;
    study: string;
    date: string;
    description: string;
    amount: string;
}

interface ReadyToBillCardProps {
    data: BillingData[];
}

const ReadyToBillCard: React.FC<ReadyToBillCardProps> = ({ data }) => {
    return (
        <div className={Styles.mainContainer}>
            <h5>Ready to Bill</h5>
            <div className={Styles.readyToBill}>
                {data.map((item, index) => (
                    <div key={index} className={Styles.card} >
                        <div>
                            <span className={Styles.name}>{item.name}</span>
                            <p>Study: {item.study}</p>
                            <p>Date: {item.date}</p>
                            <p>{item.description} - ${item.amount}</p>
                        </div>

                        <Button
                            label="Create Invoice"
                            className={``}
                            onClick={() => console.log(`Billing ${item.name}...`)}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ReadyToBillCard;
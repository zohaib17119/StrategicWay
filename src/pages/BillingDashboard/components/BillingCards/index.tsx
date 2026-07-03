import Styles from "./styles.module.scss"; // Create a CSS/SCSS file for styling

const BillingCards = () => {
    // Array of data to map
    const billingData = [
        { title: "Total Services", value: "$1,200" },
        { title: "Billing Accuracy", value: "98.3%" },
        { title: "Reconciliation Rate", value: "90.8%" },
        { title: "Unbilled Services", value: "78" },
        { title: "Avg. Processing Time", value: "14.7h" },
    ];

    return (
        <div className={Styles.cardsContainer}>
            {billingData.map((item, index) => (
                <div key={index} className={Styles.card}>
                    <div>
                    <h4 className={Styles.cardTitle}>{item.title}</h4>
                    <p className={Styles.cardValue}>{item.value}</p>
                    </div>
                    
                </div>
            ))}
        </div>
    );
};

export default BillingCards;
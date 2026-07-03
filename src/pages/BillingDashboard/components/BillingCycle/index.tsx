import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Navigation, Pagination } from 'swiper/modules';
import styles from './styles.module.scss';
import { AiOutlineExclamationCircle } from 'react-icons/ai';

const cardData = [
    {
        title: 'Daily Billing Cycle',
        pending: 12,
        completed: 45,
        revenue: '$15,000',
        attention: '12 services need attention',
    },
    {
        title: 'Weekly Billing Cycle',
        pending: 25,
        completed: 120,
        revenue: '$45,000',
        attention: '25 services need attention',
    },
    {
        title: 'Bimonthly Billing Cycle',
        pending: 8,
        completed: 95,
        revenue: '$32,000',
        attention: '8 services need attention',
    },
    {
        title: 'Weekly Billing Cycle',
        pending: 25,
        completed: 120,
        revenue: '$45,000',
        attention: '25 services need attention',
    },

];

const BillingCycle = () => {
    return (
        <Swiper
            spaceBetween={16}
            slidesPerView="auto"
            navigation={true}
            modules={[Navigation, Pagination]}
            pagination={true}
            breakpoints={{
                1824: {
                    slidesPerView: 3, // Maximum 3 slides for larger screens
                },
                768: {
                    slidesPerView: 2, // 2 slides for medium screens
                },
                580: {
                    slidesPerView: 1, // 1 slide for smaller screens
                },
            }}
            className={styles.swiperContainer}
        >
            {cardData.map((card, index) => (
                <SwiperSlide key={index}>
                    <div className={styles.card}>
                        <div className={styles.cardTitle}>{card.title}</div>
                        <div className={styles.cardDetails}>
                            <div><span>Pending: </span>{card.pending}</div>
                            <div><span>Completed: </span>{card.completed}</div>
                            <div><span>Revenue: </span><strong>{card.revenue}</strong></div>
                        </div>
                        <div className={styles.cardAttention}>
                            <span><AiOutlineExclamationCircle /></span> {card.attention}
                        </div>
                    </div>
                </SwiperSlide>
            ))}
        </Swiper>
    );
};

export default BillingCycle;
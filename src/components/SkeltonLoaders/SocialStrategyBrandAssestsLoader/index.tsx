import { Col, Row } from "react-bootstrap";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Styles from "./styles.module.scss"; // Same styles as your cards

// Skeleton for ColorCard
export const ColorCardSkeleton = () => (
    <div className={Styles.card}>
        <Skeleton height={120} style={{ borderRadius: '10px 10px 0px 0px' }} />
        <div className={Styles.cardText}>
            <div>
                <Skeleton width={60} height={14} className="mb-1" />
                <Skeleton width={80} height={12} />
            </div>
            <div>
                <Skeleton width={20} height={14} />
            </div>
        </div>
    </div>
);

// Skeleton for ImageCard
export const ImageCardSkeleton = () => (
    <div className={Styles.card}>
        <Skeleton height={70} style={{ borderRadius: '6px', padding: '3px'}} />
        <div className={Styles.cardText}>
            <div>
                <Skeleton width={100} height={14} />
            </div>
            <div>
                <Skeleton width={20} height={14} />
            </div>
        </div>
    </div>
);

// Skeleton for FontCard
export const FontCardSkeleton = () => (
    <div className={Styles.card}>
        <div className="mt-3 m-auto text-center" style={{ padding: '0 16px' }}>
            <Skeleton width={120} height={24} className="mb-2" />
        </div>
        <div className={Styles.cardText}>
            <div>
                <Skeleton width={80} height={14} />
            </div>
            <div>
                <Skeleton width={20} height={14} />
            </div>
        </div>
    </div>
);

// Skeleton for AddCard
export const AddCardSkeleton = () => (
    <div className={`${Styles.card} ${Styles.addCard}`}>
        <Skeleton width={24} height={24} />
    </div>
);

// Main Brand Assets Tab Skeleton Component
const BrandAssetsTabSkeletonLoader = () => {
    // Define the sections with their skeleton counts
    const skeletonSections = [
        { title: 'Brand Colors', component: ColorCardSkeleton, count: 4 },
        { title: 'Brand Logos', component: ImageCardSkeleton, count: 3 },
        { title: 'Brand Imagery', component: ImageCardSkeleton, count: 5 },
        { title: 'Brand Fonts', component: FontCardSkeleton, count: 2 }
    ];

    return (
        <>
            {skeletonSections.map((section, sectionIdx) => (
                <Row key={sectionIdx}>
                    {/* Section heading skeleton */}
                    <div className="my-3">
                        <Skeleton height={24} width={200} />
                    </div>

                    {/* Render skeleton cards for this section */}
                    {Array.from({ length: section.count }).map((_, idx) => (
                        <Col key={idx} xs="6" sm="4" md="3" className="mb-3">
                            <section.component />
                        </Col>
                    ))}

                    {/* Add card skeleton */}
                    <Col xs="6" sm="4" md="3" className="mb-3">
                        <AddCardSkeleton />
                    </Col>
                </Row>
            ))}
        </>
    );
};

export default BrandAssetsTabSkeletonLoader;
import { useEffect, useState } from "react";
import { ResponsiveContainer, PieChart, Pie, Tooltip, Cell } from "recharts";
import Styles from "./style.module.scss";
import { Col } from "react-bootstrap";
import Heading from "src/components/common/Heading";
import TooltipCustom from "src/components/common/TooltipCustom";


const CallAttributionSource = ({ productStatistics }) => {
    const [topFourProduct, setTopFourProduct] = useState([]);
    useEffect(() => {
        if (productStatistics.data.pieChart) {
            const products = Object.values(productStatistics.data.pieChart);
            const sortedProducts = products.sort((a: any, b: any) => b.count - a.count);
            const formattedData = sortedProducts.map((product: any) => ({
                name: product?.name,
                value: product?.count,
            }));
            setTopFourProduct(formattedData);
        }
    }, [productStatistics]);
    const colors = [
        "#2394ae",
        "#f5a41d",
        "#000",
        "#233849",
    ];
    return (
        <div className={Styles.chatSection} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Heading label="Call Attribution Source" variant="heading5" className="text-center f18 graphik-reg" />
            <ResponsiveContainer className={Styles.respCount} >
                {topFourProduct.length > 0 ? (
                    <PieChart className={Styles.pie} >
                        <Pie data={topFourProduct} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} fill="#8884d8">
                            {
                                topFourProduct?.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                                ))
                            }
                        </Pie>
                        <Tooltip
                            contentStyle={{
                                color: '#ffff',
                                border: 'none',
                                borderRadius: '5px',
                                padding: '5px',
                            }}
                            formatter={(value: number, name) => [`${name ? name : 'Product Name N/A'} : ${(value / topFourProduct.reduce((acc, cur) => acc + cur?.value, 0) * 100).toFixed(2)}%`, ""]}
                        />
                    </PieChart>
                ) : (
                    <Heading label="No data found" variant="heading5" className=" text-center f18 graphik-reg mb-5 mt-5" />
                )}
            </ResponsiveContainer>
            <div className={Styles.chartList}>
                {topFourProduct.map((product, index) => (
                    <Col xs={12} key={index}>
                        <div className={Styles.AlignTheDots}>
                            <div className={Styles[`chartColor${index + 1}`]}></div>
                            <TooltipCustom
                                content={
                                    <Heading label={product?.name ? product.name : 'Product Name N/A'} variant="heading5" className={`${product?.name ? "" : "c-secondary"} f15`} />
                                }
                                key="objective-tooltip-2"
                                icon={
                                    <Heading label={product?.name ? product.name : 'Product Name N/A'} variant="heading5" className={`${product?.name ? "" : "c-secondary"} f15`} />
                                }
                            />
                        </div>
                    </Col>
                ))}
            </div>
        </div>
    );
}
export default CallAttributionSource;
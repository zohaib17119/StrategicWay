import { useEffect, useState } from "react";
import { ResponsiveContainer, PieChart, Pie, Tooltip, Cell } from "recharts";
import Styles from "./style.module.scss";
import { Col, Row } from "react-bootstrap";
import Heading from "src/components/common/Heading";
import TooltipCustom from "src/components/common/TooltipCustom";

const CallAttributionSource = ({ productStatistics, tittle }) => {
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

    const colors = ["#2394ae", "#1e70a0", "#000"];

    return (
        <>
            <Heading label={tittle} variant="heading3" className="mt-4" />
            <div className={Styles.chatSection}>
                <Row className={Styles.chartContainer}>
                    <Col xs={8}>
                        <ResponsiveContainer width="100%" height={300}>
                            {topFourProduct.length > 0 ? (
                                <PieChart>
                                    <Pie
                                        data={topFourProduct}
                                        dataKey="value"
                                        nameKey="name"
                                        cx="50%"
                                        cy="50%"
                                        outerRadius={100}
                                        fill="#8884d8"
                                        label={({ name, percent, cx, cy, midAngle }) => {
                                            const radius = 50; // Adjust label position inside the curve
                                            const x = cx + radius * Math.cos(-midAngle * (Math.PI / 180));
                                            const y = cy + radius * Math.sin(-midAngle * (Math.PI / 180));

                                            return (
                                                <text
                                                    x={x}
                                                    y={y}
                                                    fill="white"
                                                    textAnchor="middle"
                                                    dominantBaseline="central"
                                                    fontSize={14}
                                                    fontWeight="bold"
                                                    className="f30 graphik-light"
                                                >
                                                    {(percent * 100)}%
                                                </text>
                                            );
                                        }}
                                        labelLine={false}
                                    >
                                        {topFourProduct.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: '#fff',
                                            border: '1px solid #ccc',
                                            borderRadius: '5px',
                                            padding: '10px',
                                            color: '#000',
                                        }}
                                        formatter={(value: number, name) => [`${name ? name : 'Product Name N/A'} : ${(value / topFourProduct.reduce((acc, cur) => acc + cur?.value, 0) * 100).toFixed(2)}%`, ""]}
                                    />
                                </PieChart>
                            ) : (
                                <Heading label="No data found" variant="heading5" className="text-center f18 graphik-reg mb-5 mt-5" />
                            )}
                        </ResponsiveContainer>
                    </Col>
                    <Col xs={4}>
                        <div className={Styles.chartList}>
                            {topFourProduct.map((product, index) => (
                                <div key={index} className={Styles.AlignTheDots}>
                                    <TooltipCustom
                                        content={
                                            <Heading label={product?.name ? product.name : 'Product Name N/A'} variant="heading5" className={`${product?.name ? "" : "c-secondary"} f15`} />
                                        }
                                        key="objective-tooltip-2"
                                        icon={
                                            <Heading label={product?.name ? product.name : 'Product Name N/A'} variant="heading5" className={`${product?.name ? "" : "c-secondary"} f15`} />
                                        }
                                    />
                                     {/* Colored Dot */}
                                    <div
                                        style={{
                                            width: "12px",
                                            height: "12px",
                                            borderRadius: "50%",
                                            backgroundColor: colors[index % colors.length],
                                            marginLeft: "8px",
                                        }}
                                    ></div>
                                </div>
                            ))}
                        </div>
                    </Col>
                </Row>
            </div>
        </>
    );
};

export default CallAttributionSource;

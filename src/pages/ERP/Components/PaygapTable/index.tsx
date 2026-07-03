import React from 'react';
import Styles from './style.module.scss';
import RenderAvatar from 'src/components/common/RenderAvatar';

interface PaygapData {
    name: string;
    gender: string;
    hours: number;
    actualSalary: string;
    potentialPayGap: string;
}

const PaygapTable = ({ data }: { data: PaygapData[] }) => {
    return (
        <div className={Styles.tableContainer}>
            <h3>Employees Salaries</h3>
            <table className={Styles.table}>
                <thead>
                    <tr>
                        <th className={Styles.wideColumn}>Name</th>
                        <th>Gender</th>
                        <th>Hours</th>
                        <th>Actual Salary</th>
                        <th>Potential Pay Gap</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item, index) => (
                        <tr key={index}>
                            <td className={Styles.wideColumn}>
                                <div className={Styles.content}>
                                <RenderAvatar
                                    name={`${item.name}`}
                                    varaint='round'
                                    size='m-small'
                                    customClass='contactRsponsiveAvatar'
                                />
                                <p>{item.name}</p>
                                </div>
                                </td>
                            <td>{item.gender}</td>
                            <td>{item.hours}</td>
                            <td>{item.actualSalary}</td>
                            <td>{item.potentialPayGap}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default PaygapTable;
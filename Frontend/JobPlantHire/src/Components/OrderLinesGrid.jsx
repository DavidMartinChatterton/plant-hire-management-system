
import { useState, useEffect } from "react";

function OrderLinesGrid({ orderTableId, refreshKey }) {
    const [orderLines, setOrderLines] = useState([]);
    useEffect(() => {
        if (!orderTableId) return;

        fetch(`/getOrderLines?orderTableId=${orderTableId}`)
            .then(response => response.json())
            .then(data => {
                setOrderLines(data.orderLines || []); /* Load order Lines returned from flask */
            })
            .catch(error => {
                console.error(error);
            });

    }, [orderTableId, refreshKey]);

    
    return (
        <table>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Date</th>
                    <th>Units</th>
                    <th>Qty</th>
                    <th>Total</th>
                </tr>
            </thead>

            <tbody>
                {orderLines.map((lines, index) => (
                    <tr key={index}>
                        <td>{lines.orderLineName}</td>
                        <td>{new Date(lines.orderLineDate).toLocaleDateString('en-GB')}</td>
                        <td>{lines.orderLineUnitCost}</td>
                        <td>{lines.orderLineQty}</td>
                        <td>{Number(lines.orderLineTotal).toFixed(2)}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
export default OrderLinesGrid;
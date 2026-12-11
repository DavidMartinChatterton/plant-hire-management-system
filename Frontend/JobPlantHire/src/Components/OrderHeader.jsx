// Accordion.jsx
import { useState } from "react";
import CustomerDropdown from "./CustomerDropdown";
import OrderStatusDropdown from "./OrderStatusDropdown";
import OpenOrdersDropdown from "./OpenOrdersDropdown";
import { SaveOrderHeaderService } from "./SaveOrderHeaderService";
import OrderLinesAccordion from "./OrderLinesAccordion"

export default function OrderHeader() {
    const [custTableId, setCustomerId] = useState("");
    const [orderStatusId, setOrderStatusId] = useState("");
    const [orderName, setOrderName] = useState("");
    const [orderDate, setOrderDate] = useState("");
    const [orderNotes, setOrderNotes] = useState("");
    const [orderTableId, setOrderTableId] = useState("");
    const isNewOrder = orderTableId === "";

    const handleOrderSelected = (record) => {
        setOrderTableId(record.orderTableId);
        setCustomerId(record.custTableId);
        setOrderStatusId(record.orderStatusId);
        setOrderName(record.orderName);
        setOrderDate(record.orderDate);
        setOrderNotes(record.orderNotes);

    
    };
    /* Call save order service start ---> */
    const handleCreateOrder = async () => {

        const payload = {
            customerId: custTableId,
            orderStatusId,
            orderName,
            orderDate,
            orderNotes
        };

        try { 
            const data = await SaveOrderHeaderService(payload);

            console.log("Success:", data);
            setOrderTableId(data.orderTableId);
            

        } catch (error) {

            console.error(error);
        }
    };
    /* Call save order service end   <--- */
    
    return (

        <div className="OrderHeader">
            <div>
                <label htmlFor="Order name:  ">Open orders: </label>
                <OpenOrdersDropdown
                    value={orderTableId}
                    onChange={setOrderTableId}
                    onRecordSelected={handleOrderSelected}
                />
                <CustomerDropdown value={custTableId} onChange={setCustomerId} />
                <OrderStatusDropdown value={orderStatusId} onChange={setOrderStatusId} />
            </div>
            <div>
                <label htmlFor="orderName">Order name: </label>
                <input
                    id="orderName"
                    name="orderName"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter order name"
                    value={orderName}
                    onChange={(event) => setOrderName(event.target.value)}
                />
            </div>
            <div>
                <label htmlFor="OrderDate">Order date:</label>
                <input
                    id="OrderDate"
                    name="OrderDate"
                    type="date"
                    autoComplete="date"
                    value={orderDate}
                    onChange={(event) => setOrderDate(event.target.value)}
                    required
                />
            </div>
            <div>
                <label htmlFor="orderNotes">Order text:</label>
                <input
                    id="orderNotes"
                    name="orderNotes"
                    type="text"
                    value={orderNotes}
                    onChange={(event) => setOrderNotes(event.target.value)}
                    required
                />
            </div>
            <div>
                <button
                    onClick={handleCreateOrder}
                    disabled={!isNewOrder}
                >
                    Save order
                </button>
            </div>
            
            <div>
                <OrderLinesAccordion
                    orderTableId={orderTableId} />
            </div>



        </div>



    )
}




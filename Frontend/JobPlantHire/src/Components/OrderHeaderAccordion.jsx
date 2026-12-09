// Accordion.jsx
import { useEffect, useRef, useState } from "react";
import CustomerDropdown from "./CustomerDropdown";
import OrderStatusDropdown from "./OrderStatusDropdown";
import OpenOrdersDropdown from "/OpenOrdersDropdown";

export default function OrderHeaderAccordion({ title, children }) {
    const [isOpen, setIsOpen] = useState(false);
    const [customerId, setCustomerId] = useState("");
    const [orderStatusId, setOrderStatusId] = useState("");
    const [orderName, setOrderName] = useState("");
    const [OrderDate, setOrderDate] = useState("");
    const [orderNotes, setOrderNotes] = useState("");
    comst [orderTableId, setOrderTableId] = useState("");

    return (
        <div className="OrderHeaderAccordion">
            <button
                className="Order-header"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? "▼ Order header" : "▶ Order header"} {title}
            </button>

            {isOpen && (
                <div className="accordion-content">
                    <div>
                        
                        <CustomerDropdown value={customerId} onChange={setCustomerId} />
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
                            value={OrderDate}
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

                </div>
            )}
           
        </div>
        
    );
}

import { useState } from "react";


export default function SaveOrderLineRecord({
    onOrderLineCreated,
    orderTableId,
    orderLineName,
    orderLineResource,
    orderLineDate,
    orderLineStatus,
    orderTypeId,
    orderLineUOM,
    orderLineUnitPrice,
    orderLineQty,
    // Add setters if you want to reset form fields after saving
    setOrderLineName,
    setOrderLineQty
}) {

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState("");

    const orderLineCreated = new Date().toISOString();
    const payload = {
        orderLineCreated,
        orderTableId,
        orderLineName,
        orderLineResource,
        orderLineDate,
        orderLineStatus,
        orderTypeId,
    };

    /* Submit the order line to the backend */
    async function handleSubmit(event) {
        event.preventDefault();
        setMessage("");

        /* Confirm an order is selected */
        if (!orderTableId) {
            setMessage("Please select an order first.");
            return;
        }

        const name = orderLineName ? orderLineName.trim() : "";
        if (!name) {
            setMessage("Please enter an order line name.");
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await fetch("/new-order-line", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    onOrderLineCreated,
                    orderTableId,
                    orderLineName,
                    orderLineResource,
                    orderLineDate,
                    orderLineStatus,
                    orderTypeId,
                    orderLineUOM,
                    orderLineUnitPrice,
                    orderLineQty
                }),
            });

            let result;
            try {
                result = await response.json();
            } catch {
                throw new Error(
                    `Backend returned HTTP ${response.status}. Check the Flask terminal for details.`
                );
            }

            if (!response.ok) {
                throw new Error(result.error || `Request failed (${response.status}).`);
            }

            setMessage(result.message || "New order line created successfully.");

            // Capture oder line create event
            if (onOrderLineCreated) {
                console.log("Order line created - triggering refresh");
                onOrderLineCreated();
            }
            // Optional: reset fields after successful save
            if (setOrderLineName) setOrderLineName("");
            if (setOrderLineQty) setOrderLineQty(0);

            /* Record createsd callback ---> */
            if (onOrderLineCreated) {
                onOrderLineCreated();
                /* Record createsd callback <--- */
            }

        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : "Could not add the order line. Check that the backend is running."
            );
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div>
            <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
            >
                {isSubmitting ? "Saving Line..." : "Save order Line"}
            </button>
            {message && <p style={{ marginTop: "8px", fontSize: "0.9rem" }}>{message}</p>}
        </div>
    );
}

import { useState } from "react";
import ResourceDropdown from "./ResourceDropdown.jsx";
import UOMDropdown from "./UOMDropdown.jsx";
import LineStatusDropdown from "./LineStatusDropdown.jsx";
import SaveOrderLineRecord from "./SaveOrderLineRecord";
import OrderTypeDropdown from "./OrderTypeDropdown.jsx";
import OrderLinesGrid from "./OrderLinesGrid.jsx";
export default function OrderLinesAccordion({ orderTableId, }) {
  const [isOpen, setIsOpen] = useState(false);

  /* Define order line fields */
  const [orderLineName, setOrderLineName] = useState("");
  const [orderLineQty, setOrderLineQty] = useState("");
  const [orderLineUnitPrice, setOrderLineUnitPrice] = useState("");
  const [orderLineDate, setOrderLineDate] = useState("");
  const [lineStatusId, setLineStatusId] = useState("");
  const [orderTypeId, setOrderTypeId] = useState("");
  const [resourceId, setResourceId] = useState("");
  const [UOMId, setUOMId] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);


  /* Refrsh trigger for grid ----> */
  const handleOrderLineCreated = () => {
    setRefreshKey(prev => prev + 1);
  };
  /* Refrsh trigger for grid <---- */
  console.log("Line", orderTableId)
  return (
    <div>

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "▼ Order Lines" : "► Order Lines"}
      </button>

      {isOpen && (
        <div>

          <p>Order line entry</p>
          <div>
            <OrderLinesGrid
              orderTableId={orderTableId}
              refreshKey={refreshKey}
            />
          </div>


          <div>
            <label htmlFor="orderLineName">
              Order line name:
            </label>

            <input
              id="orderLineName"
              name="orderLineName"
              type="text"
              autoComplete="name"
              placeholder="Enter order line name"
              value={orderLineName}
              onChange={(event) =>
                setOrderLineName(event.target.value)
              }
            />
          </div>

          <ResourceDropdown
            value={resourceId}
            onChange={setResourceId}
          />

          <UOMDropdown
            value={UOMId}
            onChange={setUOMId}

          />

          <LineStatusDropdown
            value={lineStatusId}
            onChange={setLineStatusId}
          />

          <OrderTypeDropdown
            value={orderTypeId}
            onChange={setOrderTypeId}

          />

          <div>
            <label htmlFor="orderLineDate">
              Line date:
            </label>

            <input
              id="orderLineDate"
              name="orderLineDate"
              type="date"
              value={orderLineDate}
              onChange={(event) =>
                setOrderLineDate(event.target.value)
              }
            />
          </div>

          <div>
            <label htmlFor="orderLineUnitPrice">
              Unit price:
            </label>

            <input
              id="orderLineUnitPrice"
              name="orderLineUnitPrice"
              type="number"
              placeholder="Unit price"
              value={orderLineUnitPrice}
              onChange={(event) =>
                setOrderLineUnitPrice(event.target.value)
              }
            />
          </div>

          <div>
            <label htmlFor="orderLineQty">
              Quantity:
            </label>

            <input
              id="orderLineQty"
              name="orderLineQty"
              type="number"
              placeholder="Quantity"
              value={orderLineQty}
              onChange={(event) =>
                setOrderLineQty(event.target.value)
              }
            />
          </div>

          <SaveOrderLineRecord
            onOrderLineCreated={handleOrderLineCreated}
            orderTableId={orderTableId}
            orderLineName={orderLineName}
            orderLineResource={resourceId}
            orderLineDate={orderLineDate}
            orderLineStatus={lineStatusId}
            orderTypeId={orderTypeId}
            orderLineUOM={UOMId} s
            orderLineUnitPrice={orderLineUnitPrice}
            orderLineQty={orderLineQty}
            setOrderLineName={setOrderLineName}
            setOrderLineQty={setOrderLineQty}

          /* Notify parent when a new order line
             has been successfully saved so the
             grid can refresh automatically */


          />

        </div>
      )}

    </div>


  );
}
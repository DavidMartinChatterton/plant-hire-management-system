import { useState, useEffect } from "react";
function OrderTypeDropdown({ value, onChange}) {
  // Stores the list returned from Flask
  const [orderTypes, setOrderTypes] = useState([]);
  
  useEffect(() => {

    fetch("/orderTypeList")
      .then(response => response.json())
      .then(data => {

        setOrderTypes(data.orderTypeList);

      })
      .catch(error => {

        console.error(error);
      });
  }, []);
  
  return (
    <select
      value={value}
      onChange={(e) => {
        onChange(e.target.value);
      }}

    >
      {orderTypes.map(orderType => (
        <option
          key={orderType.orderTypeTableId}
          value={orderType.orderTypeTableId}
        >
          {orderType.description}
        </option>
      ))}

    </select>
  );
}

export default OrderTypeDropdown;
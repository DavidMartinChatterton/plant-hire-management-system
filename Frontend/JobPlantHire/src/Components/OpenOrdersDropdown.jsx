import { useState, useEffect } from "react";
function openOrdersDropdown({ value, onChange, onRecordSelected}) {
  // Stores the list returned from Flask
  const [openOrderRecords, setOpenOrders] = useState([]);
   
  useEffect(() => {
    fetch("/openOrdersDropdown")
      .then(response => response.json())
      .then(data => { setOpenOrders(data.openOrders);
        
      })
      .catch(error => {

        console.error(error);
      });
  }, []);
  
    return (
        <select
            value={value}
            onChange={(e) => {

                const selectedRecord = openOrderRecords.find(
                    openOrderRecord =>
                        String(openOrderRecord.orderTableId) === String(e.target.value)
                );

                
                onChange(e);
                if (selectedRecord) {
                    onRecordSelected(selectedRecord); 
                
                }  

                 
            }}      
        >
    <option value="">
        Select  Order
    </option>

{
    openOrderRecords.map(openOrderRecord => (
        <option
              key={openOrderRecord.orderTableId}
            value={openOrderRecord.orderTableId}
        >
            {openOrderRecord.orderName} | {openOrderRecord.custName}
        </option>
        
    ))
}
        </select >   
    );
}
export default openOrdersDropdown;
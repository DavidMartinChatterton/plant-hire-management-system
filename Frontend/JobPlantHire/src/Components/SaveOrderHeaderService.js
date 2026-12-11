
export async function SaveOrderHeaderService(payload) {
    console.log("SaveOrderHeaderService payload", payload);

    const response = await fetch("/saveOrderHeader", 
        {
        method: "POST",
        headers: {
            "Content-Type": "application/json"  
        },
        body: JSON.stringify(payload)
    }
);
        const data = await response.json();
       

    if(!response.ok) {
        throw new Error(
            data.Error || "Failed to create order"
        );
    }
    return data;
}
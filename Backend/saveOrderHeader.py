from db import get_connection
from flask import Blueprint, request, jsonify

saveOrderHeader_bp = Blueprint("saveOrderHeader", __name__)


@saveOrderHeader_bp.route("/saveOrderHeader", methods=["POST"])
def saveOrderRecord():
   
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "error": "Expected a JSON object."
        }), 400

    print("Received:", data)

    customerId = data.get("customerId")
    orderStatusId = data.get("orderStatusId")
    orderName = data.get("orderName")
    orderDate = data.get("orderDate")
    orderNotes = data.get("orderNotes")

    print(
        "VALUES:",
        customerId,
        orderStatusId,
        orderName,
        orderDate,
        orderNotes
    )

    conn = get_connection()
    cursor = conn.cursor()

    try:
        cursor.execute(
            """
            INSERT INTO ORDERTABLE
            (
                CUSTTABLEID,
                ORDERSTATUSTABLEID,
                ORDERNAME,
                ORDERDATE,
                NOTES
                
            )
            VALUES (%s, %s, %s, %s, %s)
            RETURNING ORDERTABLEID;
            """,
            (
                customerId,
                orderStatusId,
                orderName.strip() if orderName else "",
                orderDate,
                orderNotes.strip() if orderNotes else ""

            )
        )

        newOrderId = cursor.fetchone()[0]
        print("New Order Id:", newOrderId)

        conn.commit()

        return jsonify({
            "message": "New order created successfully",
            "OrderTableId": newOrderId
        }), 201

    except Exception as e:

        conn.rollback()
        print("INSERT FAILED:", str(e))

        return jsonify({
            "error": str(e)
        }), 500

    finally:
        cursor.close()
        conn.close()
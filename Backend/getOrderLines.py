from flask import Blueprint, jsonify, request
from db import get_connection

# Populate Order Lines for Grid
getOrderLines_bp = Blueprint("order_grid", __name__)

@getOrderLines_bp.route("/getOrderLines", methods=["GET"])
def get_orders():

    orderTableId = request.args.get("orderTableId")

    print("=================================")
    print("orderTableId =", orderTableId)
    print("=================================")

    if not orderTableId:
        return jsonify({
            "error": "orderTableId not supplied",
            "orderLines": []
        }), 400

    conn = get_connection()
    cursor = conn.cursor()

    try:

        cursor.execute(
            """
            SELECT
                ORDERLINENAME,
                ORDERLINEDATE,
                UNITCOST,
                QTY,
                UNITCOST * QTY AS LINETOTAL
            FROM ORDERLINETABLE
            WHERE ORDERTABLEID = %s
            ORDER BY ORDERLINEDATE
            """,
            (orderTableId,)
        )

        rows = cursor.fetchall()

        print("Rows returned:", len(rows))

        order_lines = [
            {
                "orderLineName": row[0],
                "orderLineDate": row[1],
                "orderLineUnitCost": row[2],
                "orderLineQty": row[3],
                "orderLineTotal": row[4]
            }
            for row in rows
        ]

        return jsonify({
            "orderLines": order_lines
        })

    except Exception as e:

        print("ERROR:", e)

        return jsonify({
            "error": str(e),
            "orderLines": []
        }), 500

    finally:
        cursor.close()
        conn.close()
        print("Connection closed")
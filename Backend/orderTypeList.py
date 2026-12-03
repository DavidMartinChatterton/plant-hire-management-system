from flask import Blueprint, jsonify
from db import get_connection

# Populate order type lookup list
orderTypeList_bp = Blueprint("orderTypeList", __name__)

@orderTypeList_bp.route("/orderTypeList", methods=["GET"])
def get_types():
    conn = get_connection()
    cursor = conn.cursor()

    try:
        cursor.execute(
            """
            SELECT 
                ORDERTYPETABLEID,
                DESCRIPTION
            FROM 
                ORDERTYPETABLE
            ORDER BY 
                DESCRIPTION
            """
        )
        # Property names must match the names used in React
        orderTypeList = [
            {"orderTypeTableId": row[0], "description": row[1]} 
            for row in cursor.fetchall()
        ]
    finally:
        cursor.close()
        conn.close()
    # Return order type list to React
    return jsonify({"orderTypeList": orderTypeList})

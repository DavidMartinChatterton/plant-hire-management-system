from flask import Blueprint, jsonify
from db import get_connection

#Populate order list for lookups
openOrderList_bp = Blueprint("openOrderList", __name__)

@openOrderList_bp.route("/openOrdersDropdown", methods=["GET"])
def getOpenOrders():
    conn = get_connection()
    cursor = conn.cursor()

    try:
        cursor.execute(
            """
            SELECT
                OT.ORDERTABLEID, 
                OT.ORDERNUM, 
                OT.ORDERNAME,
                OT.NOTES,
                OT.ORDERDATE, 
                CT.CUSTNAME, 
                CT.CUSTTABLEID,
                OS.DESCRIPTION AS STATUS, 
                OS.ORDERSTATUSTABLEID,
                OTY.DESCRIPTION AS ORDERTYPE, 
                OTY.ORDERTYPETABLEID
            FROM
                ORDERTABLE AS OT
            JOIN
                CUSTTABLE AS CT
            ON
                CT.CUSTTABLEID = OT.CUSTTABLEID
            JOIN 
                ORDERSTATUSTABLE AS OS 
            ON
                OS.ORDERSTATUSTABLEID = OT.ORDERSTATUSTABLEID
            LEFT OUTER JOIN
                ORDERTYPETABLE AS OTY
            ON
                OTY.ORDERTYPETABLEID = OT.ORDERTYPETABLEID
            WHERE
                OS.DESCRIPTION NOT IN ('Complete', 'Cancelled')
            """
        )
        rows = cursor.fetchall()
        openOrders = [
                    {
                        "orderTableId":     row[0],
                        "orderNum":         row[1], 
                        "orderName":        row[2],
                        "orderNotes":        row[3],
                        "orderDate":        row[4].isoformat() if row[4] else None, 
                        "custName":         row[5],
                        "custTableId":      row[6], 
                        "orderStatus":      row[7],
                        "orderStatusId":    row[8], 
                        "orderType":        row[9],
                        "orderTypeId":      row[10]
                    }
                    for row in rows
                    ]
                  
    finally:
        cursor.close()
        conn.close()

    return jsonify({"openOrders": openOrders})
                  
# db.py
import mysql.connector

def get_connection():
    return mysql.connector.connect(
        host="localhost",
        user="root",           # use your MySQL user (default is 'root')
        password="",           # use your MySQL password (default is empty)
        database="greenguide"
    )

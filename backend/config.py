import os
import pyodbc

def get_connection():
    driver = os.environ.get('DB_DRIVER', 'MariaDB ODBC 3.2 Driver')
    server = os.environ.get('DB_SERVER', 'db-server')
    port = os.environ.get('DB_PORT', '3306')
    database = os.environ.get('DB_NAME', 'olympia_db')
    user = os.environ.get('DB_USER', 'root')
    password = os.environ.get('DB_PASSWORD', '')

    conn = pyodbc.connect(
        f'DRIVER={{{driver}}};'
        f'SERVER={server};'
        f'PORT={port};'
        f'DATABASE={database};'
        f'USER={user};'
        f'PASSWORD={password};'
        'OPTION=3;'
        'CHARSET=UTF8MB4;'
    )
    return conn

from sqlalchemy import create_engine

SERVER = "DESKTOP-HE5HQKA\\SQLEXPRESS01"
DATABASE = "InventarioRepuestos"

DATABASE_URL = f"mssql+pyodbc://@{SERVER}/{DATABASE}?driver=ODBC+Driver+18+for+SQL+Server&trusted_connection=yes&TrustServerCertificate=yes"

engine = create_engine(DATABASE_URL)

connection = engine.connect()

print("Conexion exitosa a SQL Server")
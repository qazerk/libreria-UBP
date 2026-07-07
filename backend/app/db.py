from sqlmodel import create_engine, SQLModel

DATABASE_URL = "postgresql+psycopg://postgres:postgres@localhost:5432/libreria"

engine = create_engine(DATABASE_URL, echo=True)

def crear_tablas():
    SQLModel.metadata.create_all(engine)
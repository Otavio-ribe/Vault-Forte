from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import mysql.connector
import random

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def conectar():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="otavio2005",
        database="vault"
    )

class Item(BaseModel):
    nome_item: str
    categoria: str
    descricao: str
    valor: float 
    imagem: str

@app.post("/itens")
def cadastrar_item(item: Item):

    conexao = conectar()
    cursor = conexao.cursor()

    codigo_vault = f"VX-{random.randint(10000,99999)}"

    sql = """
        INSERT INTO itens(nome_item, categoria, descricao, valor, imagem,codigo_vault)
        VALUES (%s, %s, %s, %s, %s, %s)
    """

    valores = (
        item.nome_item,
        item.categoria,
        item.descricao,
        item.valor,
        item.imagem,
        codigo_vault
    )

    cursor.execute(sql, valores)

    conexao.commit()

    cursor.close()
    conexao.close()

    return {
        "mensagem": "Item cadastrado com sucesso!",
        "codigo_vault": codigo_vault
    }

@app.get("/itens")
def listar_itens():

    conexao = conectar()

    cursor = conexao.cursor(dictionary=True)

    cursor.execute("""
        SELECT *
        FROM itens
        ORDER BY id DESC
    """)

    itens = cursor.fetchall()

    cursor.close()
    conexao.close()

    return itens
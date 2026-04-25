from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import sqlite3

app = FastAPI(title="mAxIvis Andean Core API", version="2.0.0")
DB_PATH = "maxivis_core_v2.db"

def init_db():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute('''CREATE TABLE IF NOT EXISTS economy_ledger 
                      (id INTEGER PRIMARY KEY, sector TEXT, payload TEXT, value_usd REAL, status TEXT)''')
    conn.commit()
    conn.close()

init_db()

class EconomicPayload(BaseModel):
    sector: str
    payload: str
    value_usd: float

@app.get("/health")
def read_health():
    return {"status": "Operational", "region": "LATAM", "governance": "King MAXIMUS & Queen mAxIvis"}

@app.post("/api/v1/ledger/entry")
def log_economic_activity(entry: EconomicPayload):
    forbidden_tokens = ["DROP", "SELECT", "DELETE", "UPDATE", "--", ";"]
    if any(token in entry.payload.upper() for token in forbidden_tokens):
        raise HTTPException(status_code=403, detail="Siren Guard Triggered")
    
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("INSERT INTO economy_ledger (sector, payload, value_usd, status) VALUES (?, ?, ?, ?)", 
                   (entry.sector, entry.payload, entry.value_usd, "Verified"))
    conn.commit()
    conn.close()
    return {"status": "success", "sector": entry.sector}

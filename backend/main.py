# # FastAPI backend for Darkstore Inventory
# # - POST /upload-csv : upload CSV or Excel, normalize headers, store in Postgres
# # - GET  /metrics    : KPIs for dashboard cards
# # - GET  /charts     : datasets for Recharts (category bars, trend, top products, low stock, region pie, 7-day forecast)
# # Env:
# #   DATABASE_URL     -> Postgres URL (Supabase/Neon). Example:
# #                      postgresql://USER:PASSWORD@HOST:5432/DBNAME?sslmode=require
# #   FRONTEND_ORIGIN  -> e.g. http://localhost:3000 (CORS). Defaults to "*".

# import os
# from datetime import datetime
# from typing import Optional, Dict, Any
# from fastapi import FastAPI, UploadFile, File, HTTPException
# from fastapi.middleware.cors import CORSMiddleware
# from pydantic import BaseModel
# from sqlalchemy import create_engine, Column, Integer, String, Date, Float, DateTime, ForeignKey
# from sqlalchemy.orm import sessionmaker, relationship, declarative_base
# import pandas as pd
# import io

# DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./app.db")  # falls back to local sqlite for quick testing

# engine = create_engine(DATABASE_URL, pool_pre_ping=True)
# SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
# Base = declarative_base()

# class Upload(Base):
#     __tablename__ = "uploads"
#     id = Column(Integer, primary_key=True, index=True)
#     filename = Column(String, nullable=False)
#     uploaded_at = Column(DateTime, default=datetime.utcnow)
#     row_count = Column(Integer, default=0)
#     notes = Column(String, default="")
#     records = relationship("Record", back_populates="upload", cascade="all, delete-orphan")

# class Record(Base):
#     __tablename__ = "records"
#     id = Column(Integer, primary_key=True, index=True)
#     upload_id = Column(Integer, ForeignKey("uploads.id", ondelete="CASCADE"), index=True)
#     # normalized columns (keep generic so one CSV works)
#     date = Column(Date, nullable=True, index=True)
#     sku = Column(String, nullable=True, index=True)
#     product_name = Column(String, nullable=True)
#     category = Column(String, nullable=True, index=True)
#     region = Column(String, nullable=True, index=True)
#     stock = Column(Integer, nullable=True)
#     reorder_point = Column(Integer, nullable=True)
#     units_sold = Column(Integer, nullable=True)
#     unit_price = Column(Float, nullable=True)
#     upload = relationship("Upload", back_populates="records")

# def init_db():
#     Base.metadata.create_all(bind=engine)

# app = FastAPI(title="Inventory Backend", version="1.0.0")

# # CORS
# FRONTEND_ORIGIN = os.getenv("FRONTEND_ORIGIN", "*")
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=[FRONTEND_ORIGIN] if FRONTEND_ORIGIN != "*" else ["*"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# @app.on_event("startup")
# def on_startup():
#     init_db()

# @app.get("/health")
# def health():
#     return {"status": "ok", "time": datetime.utcnow().isoformat()}

# class UploadResponse(BaseModel):
#     upload_id: int
#     row_count: int
#     filename: str

# REQUIRED_COLUMNS = {"sku","product_name","category","stock","reorder_point","units_sold","unit_price","date"}
# OPTIONAL_COLUMNS = {"region"}

# def parse_csv(file_bytes: bytes) -> pd.DataFrame:
#     try:
#         df = pd.read_csv(io.BytesIO(file_bytes))
#     except Exception:
#         df = pd.read_excel(io.BytesIO(file_bytes))

#     # normalize names
#     df.columns = [str(c).strip().lower().replace(" ", "_") for c in df.columns]
#     rename_map = {
#         "product": "product_name",
#         "name": "product_name",
#         "price": "unit_price",
#         "qty": "units_sold",
#         "quantity": "units_sold",
#         "sold": "units_sold",
#         "stock_level": "stock",
#         "reorderlevel": "reorder_point",
#         "reorder_level": "reorder_point",
#         "date_time": "date",
#         "timestamp": "date",
#         "region_name": "region",
#     }
#     for k,v in rename_map.items():
#         if k in df.columns and v not in df.columns:
#             df.rename(columns={k:v}, inplace=True)

#     # ensure all expected columns exist (fill with None)
#     for col in REQUIRED_COLUMNS.union(OPTIONAL_COLUMNS):
#         if col not in df.columns:
#             df[col] = None

#     # types
#     if "date" in df.columns:
#         df["date"] = pd.to_datetime(df["date"], errors="coerce").dt.date
#     for col in ["stock","reorder_point","units_sold"]:
#         df[col] = pd.to_numeric(df[col], errors="coerce").astype("float").round().astype("Int64")
#     if "unit_price" in df.columns:
#         df["unit_price"] = pd.to_numeric(df["unit_price"], errors="coerce").astype(float)

#     keep = list(REQUIRED_COLUMNS.union(OPTIONAL_COLUMNS))
#     return df[keep]

# @app.post("/upload-csv", response_model=UploadResponse)
# async def upload_csv(file: UploadFile = File(...)):
#     if not file.filename.lower().endswith((".csv",".xlsx",".xls")):
#         raise HTTPException(status_code=400, detail="Please upload a .csv or .xlsx file")
#     content = await file.read()
#     df = parse_csv(content)
#     if df.empty:
#         raise HTTPException(status_code=400, detail="No rows detected after parsing")

#     db = SessionLocal()
#     try:
#         up = Upload(filename=file.filename, row_count=int(df.shape[0]))
#         db.add(up)
#         db.flush()  # get id

#         rows = []
#         for _, r in df.iterrows():
#             rows.append(Record(
#                 upload_id=up.id,
#                 date = r.get("date"),
#                 sku = (r.get("sku") if pd.notna(r.get("sku")) else None),
#                 product_name = (r.get("product_name") if pd.notna(r.get("product_name")) else None),
#                 category = (r.get("category") if pd.notna(r.get("category")) else None),
#                 region = (r.get("region") if pd.notna(r.get("region")) else None),
#                 stock = (int(r.get("stock")) if pd.notna(r.get("stock")) else None),
#                 reorder_point = (int(r.get("reorder_point")) if pd.notna(r.get("reorder_point")) else None),
#                 units_sold = (int(r.get("units_sold")) if pd.notna(r.get("units_sold")) else None),
#                 unit_price = (float(r.get("unit_price")) if pd.notna(r.get("unit_price")) else None),
#             ))
#         db.bulk_save_objects(rows)
#         db.commit()
#         return UploadResponse(upload_id=up.id, row_count=int(df.shape[0]), filename=file.filename)
#     except Exception:
#         db.rollback()
#         raise
#     finally:
#         db.close()

# def _latest_upload_id(db):
#     up = db.query(Upload).order_by(Upload.uploaded_at.desc()).first()
#     return up.id if up else None

# def _df_for_upload(db, upload_id: Optional[int]=None) -> pd.DataFrame:
#     if upload_id is None:
#         upload_id = _latest_upload_id(db)
#     if upload_id is None:
#         return pd.DataFrame()
#     q = db.query(Record).filter(Record.upload_id==upload_id)
#     data = []
#     for r in q:
#         data.append({
#             "date": r.date,
#             "sku": r.sku,
#             "product_name": r.product_name,
#             "category": r.category,
#             "region": r.region,
#             "stock": r.stock,
#             "reorder_point": r.reorder_point,
#             "units_sold": r.units_sold,
#             "unit_price": r.unit_price,
#         })
#     return pd.DataFrame(data)

# @app.get("/metrics")
# def metrics(upload_id: Optional[int]=None) -> Dict[str, Any]:
#     db = SessionLocal()
#     try:
#         df = _df_for_upload(db, upload_id)
#         if df.empty:
#             return {"kpis": {}, "message": "no data yet"}
#         df["stock"] = pd.to_numeric(df["stock"], errors="coerce")
#         df["reorder_point"] = pd.to_numeric(df["reorder_point"], errors="coerce")
#         df["units_sold"] = pd.to_numeric(df["units_sold"], errors="coerce")
#         df["unit_price"] = pd.to_numeric(df["unit_price"], errors="coerce")
#         df["sales"] = df["units_sold"].fillna(0) * df["unit_price"].fillna(0)

#         inventory_value = float((df["stock"].fillna(0)*df["unit_price"].fillna(0)).sum())
#         stock_outs = int((df["stock"].fillna(0) <= 0).sum())
#         low_stock = int((df["stock"].fillna(0) <= df["reorder_point"].fillna(0)).sum())
#         unique_skus = int(df["sku"].nunique(dropna=True))
#         fill_rate = float(100 * (1 - stock_outs/max(unique_skus,1)))

#         weekly_revenue = 0.0
#         if "date" in df.columns and df["date"].notna().any():
#             dfd = df[df["date"].notna()].copy()
#             weekly_cut = pd.Timestamp(datetime.utcnow().date()) - pd.Timedelta(days=7)
#             weekly_revenue = float(dfd[dfd["date"]>=weekly_cut.date()]["sales"].sum())

#         kpis = {
#             "inventoryValue": round(inventory_value, 2),
#             "stockOuts": stock_outs,
#             "lowStock": low_stock,
#             "uniqueSkus": unique_skus,
#             "fillRatePct": round(fill_rate, 2),
#             "weeklyRevenue": round(weekly_revenue, 2),
#         }
#         return {"kpis": kpis}
#     finally:
#         db.close()

# @app.get("/charts")
# def charts(upload_id: Optional[int]=None) -> Dict[str, Any]:
#     db = SessionLocal()
#     try:
#         df = _df_for_upload(db, upload_id)
#         if df.empty:
#             return {"charts": {}}

#         for c in ["stock","reorder_point","units_sold","unit_price"]:
#             if c in df.columns:
#                 df[c] = pd.to_numeric(df[c], errors="coerce")
#         df["sales"] = df["units_sold"].fillna(0) * df["unit_price"].fillna(0)

#         # 1) Inventory by category
#         by_cat = (df.groupby("category", dropna=True)["stock"]
#                     .sum().reset_index().rename(columns={"category":"name","stock":"value"}))
#         inv_by_category = by_cat.to_dict(orient="records")

#         # 2) Top products
#         top_products = (df.groupby(["sku","product_name"], dropna=True)["units_sold"]
#                           .sum()
#                           .reset_index()
#                           .sort_values("units_sold", ascending=False)
#                           .head(10))
#         top_products["name"] = top_products["product_name"].fillna(top_products["sku"])
#         top_products = top_products[["name","units_sold"]].rename(columns={"units_sold":"value"})
#         top_products = top_products.to_dict(orient="records")

#         # 3) Sales trend
#         sales_trend = []
#         if df["date"].notna().any():
#             dfd = df[df["date"].notna()].copy()
#             trend = (dfd.groupby("date")["sales"].sum().reset_index()
#                         .sort_values("date"))
#             trend["date"] = trend["date"].astype(str)
#             trend.rename(columns={"sales":"value"}, inplace=True)
#             sales_trend = trend.to_dict(orient="records")

#         # 4) Low stock products
#         low = df[(df["stock"].fillna(0) <= df["reorder_point"].fillna(-1)) & df["product_name"].notna()]
#         low = (low.groupby("product_name")["stock"].sum().reset_index()
#                   .rename(columns={"product_name":"name","stock":"value"})
#                   .sort_values("value").head(10))
#         low_stock_products = low.to_dict(orient="records")

#         # 5) Region sales
#         region_sales = []
#         if "region" in df.columns:
#             region_sales = (df.groupby("region", dropna=True)["sales"].sum().reset_index()
#                               .rename(columns={"region":"name","sales":"value"})
#                               .to_dict(orient="records"))

#         # 6) Demand forecast (NeuralProphet optional, with safe fallback)
#         forecast = []
#         try:
#             from neuralprophet import NeuralProphet
#             if df["date"].notna().any():
#                 dfd = df[df["date"].notna()].copy()
#                 daily = (dfd.groupby("date")["units_sold"].sum().reset_index().rename(columns={"date":"ds","units_sold":"y"}))
#                 if daily.shape[0] >= 7:
#                     m = NeuralProphet(n_forecasts=7, n_lags=7)
#                     m.fit(daily, freq="D", progress="none")
#                     fut = m.make_future_dataframe(daily, periods=7, n_historic_predictions=False)
#                     fcst = m.predict(fut)
#                     last = fcst.tail(7).copy()
#                     vals = last[["ds","yhat1"]].copy()
#                     vals["date"] = pd.to_datetime(vals["ds"]).dt.date.astype(str)
#                     vals.rename(columns={"yhat1":"value"}, inplace=True)
#                     forecast = vals[["date","value"]].to_dict(orient="records")
#         except Exception:
#             # fallback: simple last-3-day moving average
#             if df["date"].notna().any():
#                 dfd = df[df["date"].notna()].copy()
#                 daily = (dfd.groupby("date")["units_sold"].sum().reset_index().sort_values("date"))
#                 if daily.shape[0] >= 3:
#                     daily["ma"] = daily["units_sold"].rolling(3, min_periods=1).mean()
#                     last_date = daily["date"].max()
#                     last_ma = float(daily["ma"].iloc[-1])
#                     future = []
#                     for i in range(1,8):
#                         fut_date = pd.Timestamp(last_date) + pd.Timedelta(days=i)
#                         future.append({"date": str(fut_date.date()), "value": float(last_ma)})
#                     forecast = future

#         return {"charts": {
#             "inventoryByCategory": inv_by_category,
#             "topProducts": top_products,
#             "salesTrend": sales_trend,
#             "lowStockProducts": low_stock_products,
#             "regionSales": region_sales,
#             "demandForecast": forecast
#         }}
#     finally:
#         db.close()

# from fastapi import FastAPI, UploadFile, File
# import pandas as pd
# import os

# app = FastAPI()

# UPLOAD_FOLDER = "uploads"
# os.makedirs(UPLOAD_FOLDER, exist_ok=True)
# last_uploaded_file = None

# @app.post("/upload")
# async def upload_csv(file: UploadFile = File(...)):
#     global last_uploaded_file
#     file_path = os.path.join(UPLOAD_FOLDER, file.filename)
#     with open(file_path, "wb") as f:
#         f.write(await file.read())
#     last_uploaded_file = file_path
#     return {"message": "File uploaded successfully"}

# @app.get("/summary")
# async def get_summary():
#     global last_uploaded_file
#     if not last_uploaded_file:
#         return {"error": "No file uploaded yet"}

#     # Read CSV
#     df = pd.read_csv(last_uploaded_file)

#     # Example summary
#     summary = {
#         "rows": len(df),
#         "columns": list(df.columns),
#         "numeric_summary": df.describe(include="all").to_dict()
#     }
#     return summary

# new one 11119850394530l;mvk348583254230940239 broooooooooooooooooooo

# import os
# import pandas as pd
# from fastapi import FastAPI, UploadFile, File, HTTPException
# from fastapi.middleware.cors import CORSMiddleware
# from sqlalchemy import create_engine, Column, Integer, String, Float
# from sqlalchemy.ext.declarative import declarative_base
# from sqlalchemy.orm import sessionmaker
# from sqlalchemy.exc import SQLAlchemyError

# # -----------------------------
# # Database setup
# # -----------------------------
# DATABASE_URL = "postgresql://postgres:password@localhost/inventory_db"
# engine = create_engine(DATABASE_URL)
# SessionLocal = sessionmaker(bind=engine)
# Base = declarative_base()

# class Inventory(Base):
#     __tablename__ = "inventory"
#     id = Column(Integer, primary_key=True, index=True)
#     product = Column(String, index=True)
#     quantity = Column(Integer)
#     price = Column(Float)
#     category = Column(String)

# Base.metadata.create_all(bind=engine)

# # -----------------------------
# # FastAPI app setup
# # -----------------------------
# app = FastAPI(title="Inventory Dashboard API")

# # Enable CORS (so frontend can call backend)
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# # -----------------------------
# # File upload & DB insert
# # -----------------------------
# @app.post("/upload-csv")
# async def upload_csv(file: UploadFile = File(...)):
#     try:
#         contents = await file.read()
#         with open(file.filename, "wb") as f:
#             f.write(contents)

#         df = pd.read_csv(file.filename)

#         session = SessionLocal()
#         for _, row in df.iterrows():
#             item = Inventory(
#                 product=row["product"],
#                 quantity=int(row["quantity"]),
#                 price=float(row["price"]),
#                 category=row.get("category", "Uncategorized")
#             )
#             session.add(item)
#         session.commit()
#         session.close()

#         return {"message": "File uploaded and data inserted successfully"}
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=str(e))

# # -----------------------------
# # Metrics Endpoint
# # -----------------------------
# @app.get("/metrics")
# def get_metrics():
#     try:
#         db = SessionLocal()
#         total_products = db.query(Inventory).count()
#         total_quantity = db.query(Inventory).with_entities(
#             Inventory.quantity).all()
#         total_quantity = sum(q[0] for q in total_quantity)

#         avg_price = db.query(Inventory).with_entities(
#             Inventory.price).all()
#         avg_price = sum(p[0] for p in avg_price) / len(avg_price) if avg_price else 0

#         db.close()
#         return {
#             "total_products": total_products,
#             "total_quantity": total_quantity,
#             "average_price": avg_price
#         }
#     except SQLAlchemyError as e:
#         raise HTTPException(status_code=500, detail=str(e))

# # -----------------------------
# # Charts Endpoint
# # -----------------------------
# @app.get("/charts")
# def get_charts():
#     try:
#         db = SessionLocal()
#         data = db.query(Inventory.category, Inventory.quantity).all()
#         db.close()

#         chart_data = {}
#         for category, qty in data:
#             chart_data[category] = chart_data.get(category, 0) + qty

#         return chart_data
#     except SQLAlchemyError as e:
#         raise HTTPException(status_code=500, detail=str(e))

# # -----------------------------
# # Preview Uploads (extra feature)
# # -----------------------------
# UPLOAD_FOLDER = "uploads"
# os.makedirs(UPLOAD_FOLDER, exist_ok=True)
# last_uploaded_file = None

# @app.post("/upload-preview")
# async def upload_preview(file: UploadFile = File(...)):
#     global last_uploaded_file
#     file_path = os.path.join(UPLOAD_FOLDER, file.filename)
#     with open(file_path, "wb") as f:
#         f.write(await file.read())
#     last_uploaded_file = file_path
#     return {"message": "File uploaded successfully", "path": file_path}

# @app.get("/summary-preview")
# async def get_summary_preview():
#     global last_uploaded_file
#     if not last_uploaded_file:
#         return {"error": "No file uploaded yet"}
#     df = pd.read_csv(last_uploaded_file)
#     return {
#         "rows": len(df),
#         "columns": list(df.columns),
#         "numeric_summary": df.describe(include="all").to_dict()
#     }


# NEW ONE BRO 


# import psycopg2
# import os
# import pandas as pd
# from fastapi import FastAPI, UploadFile, File
# from fastapi.middleware.cors import CORSMiddleware
# from sqlalchemy import create_engine, text
# from dotenv import load_dotenv

# # Load environment variables
# load_dotenv()
# DATABASE_URL = os.getenv("DATABASE_URL")

# # Database connection
# engine = create_engine(DATABASE_URL)

# app = FastAPI()

# # Allow frontend to talk to backend
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# @app.get("/health")
# def health_check():
#     return {"status": "ok"}

# @app.post("/upload")
# async def upload_csv(file: UploadFile = File(...)):
#     df = pd.read_csv(file.file)

#     # Save data into Neon Postgres
#     df.to_sql("inventory", engine, if_exists="replace", index=False)

#     return {"message": "File uploaded and stored in database successfully"}

# @app.get("/summary")
# def get_summary():
#     conn = psycopg2.connect(DATABASE_URL)
#     try:
#         query = "SELECT * FROM inventory"
#         df = pd.read_sql(query, conn)
#     except Exception as e:
#         conn.close()
#         return {"error": f"Failed to read from DB: {str(e)}"}
#     finally:
#         conn.close()

#     if df.empty:
#         return {"message": "No data available"}

#     summary = {}

#     # total_items
#     if "quantity" in df.columns:
#         summary["total_items"] = int(df["quantity"].sum())
#     else:
#         summary["total_items"] = 0

#     # unique_products
#     if "item_name" in df.columns:
#         summary["unique_products"] = int(df["item_name"].nunique())
#     else:
#         summary["unique_products"] = 0

#     # avg_price
#     if "price" in df.columns:
#         summary["avg_price"] = float(df["price"].mean())
#     else:
#         summary["avg_price"] = 0.0

#     # categories
#     if "category" in df.columns:
#         summary["categories"] = df["category"].value_counts().to_dict()
#     else:
#         summary["categories"] = {}

#     return summary

# new one brooooo siuuuuuuu

# import os
# from typing import Optional, List
# from datetime import datetime

# import pandas as pd
# from fastapi import FastAPI, UploadFile, File, Query, HTTPException
# from fastapi.middleware.cors import CORSMiddleware
# from sqlalchemy import create_engine, inspect
# from dotenv import load_dotenv

# # -----------------------------
# # Setup
# # -----------------------------
# load_dotenv()
# DATABASE_URL = os.getenv("DATABASE_URL")
# if not DATABASE_URL:
#     raise RuntimeError("DATABASE_URL is not set. Put it in your .env.")

# engine = create_engine(DATABASE_URL)

# app = FastAPI(title="inventPRO API")

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],   # keep if your frontend runs on a different port
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# TABLE_NAME = "inventory"

# # -----------------------------
# # Helpers
# # -----------------------------
# def table_exists(name: str) -> bool:
#     insp = inspect(engine)
#     return insp.has_table(name)

# def load_df() -> pd.DataFrame:
#     if not table_exists(TABLE_NAME):
#         return pd.DataFrame()
#     return pd.read_sql(f'SELECT * FROM "{TABLE_NAME}"', engine)

# def coerce_columns(df: pd.DataFrame) -> pd.DataFrame:
#     """
#     Standardize common column names if user uploads slightly different headers.
#     You can extend the mapping below to match your CSVs.
#     """
#     if df.empty:
#         return df

#     # lower-case columns and strip spaces
#     df = df.rename(columns={c: c.strip().lower() for c in df.columns})

#     # alias map (add as needed)
#     alias = {
#         "item": "item_name",
#         "product": "item_name",
#         "name": "item_name",
#         "qty": "quantity",
#         "stock": "quantity",
#         "mrp": "price",
#         "cost": "price",
#         "cat": "category",
#         "region_name": "region",
#         "owner": "manager",
#         "assignee": "manager",
#         "lastupdate": "last_updated",
#     }

#     df = df.rename(columns={k: v for k, v in alias.items() if k in df.columns})

#     # ensure expected dtypes if present
#     for col in ["quantity", "price", "reorder_level"]:
#         if col in df.columns:
#             df[col] = pd.to_numeric(df[col], errors="coerce").fillna(0).astype(int if col != "price" else float)

#     if "last_updated" in df.columns:
#         df["last_updated"] = pd.to_datetime(df["last_updated"], errors="coerce")

#     return df

# # Safe getters
# def col(df: pd.DataFrame, name: str) -> Optional[pd.Series]:
#     return df[name] if name in df.columns else None

# # -----------------------------
# # Health
# # -----------------------------
# @app.get("/health")
# def health_check():
#     return {"status": "ok"}

# # -----------------------------
# # Upload CSV -> DB
# # -----------------------------
# @app.post("/upload")
# async def upload_csv(file: UploadFile = File(...)):
#     try:
#         raw = pd.read_csv(file.file)
#     except Exception:
#         file.file.seek(0)
#         raw = pd.read_excel(file.file)

#     df = coerce_columns(raw)

#     # write to DB (replace entire table to keep frontend simple)
#     df.to_sql(TABLE_NAME, engine, if_exists="replace", index=False)
#     return {
#         "message": "File uploaded and stored successfully",
#         "rows": int(len(df)),
#         "columns": list(df.columns),
#     }

# # -----------------------------
# # Dashboard Summary
# # -----------------------------
# @app.get("/summary")
# def get_summary():
#     df = load_df()
#     if df.empty:
#         return {
#             "total_items": 0,
#             "unique_products": 0,
#             "avg_price": 0.0,
#             "categories": {},
#         }

#     q = col(df, "quantity")
#     p = col(df, "price")
#     item = col(df, "item_name")
#     cat = col(df, "category")

#     total_items = int(q.sum()) if q is not None else int(len(df))
#     unique_products = int(item.nunique()) if item is not None else int(len(df))
#     avg_price = float(p.mean()) if p is not None and len(df) else 0.0
#     categories = cat.value_counts().to_dict() if cat is not None else {}

#     return {
#         "total_items": total_items,
#         "unique_products": unique_products,
#         "avg_price": round(avg_price, 2),
#         "categories": categories,
#     }

# # -----------------------------
# # Inventory (list + filters + pagination)
# # -----------------------------
# @app.get("/inventory")
# def get_inventory(
#     page: int = Query(1, ge=1),
#     page_size: int = Query(25, ge=1, le=500),
#     search: Optional[str] = None,
#     category: Optional[str] = None,
#     region: Optional[str] = None,
#     status: Optional[str] = None,
#     sort_by: Optional[str] = None,     # e.g., "item_name", "quantity", "price", "last_updated"
#     sort_dir: str = Query("asc", pattern="^(asc|desc)$"),
# ):
#     df = load_df()
#     if df.empty:
#         return {"total": 0, "page": page, "page_size": page_size, "items": []}

#     df = coerce_columns(df)

#     # filters
#     if search:
#         s = search.lower()
#         cols = [c for c in ["item_name", "sku", "category", "region"] if c in df.columns]
#         if cols:
#             mask = pd.Series(False, index=df.index)
#             for c in cols:
#                 mask = mask | df[c].astype(str).str.lower().str.contains(s, na=False)
#             df = df[mask]

#     if category and "category" in df.columns:
#         df = df[df["category"].astype(str) == category]

#     if region and "region" in df.columns:
#         df = df[df["region"].astype(str) == region]

#     if status and "status" in df.columns:
#         df = df[df["status"].astype(str) == status]

#     total = int(len(df))

#     # sort
#     if sort_by and sort_by in df.columns:
#         df = df.sort_values(sort_by, ascending=(sort_dir == "asc"))

#     # paginate
#     start = (page - 1) * page_size
#     end = start + page_size
#     items = df.iloc[start:end].fillna("").to_dict(orient="records")

#     return {"total": total, "page": page, "page_size": page_size, "items": items}

# # -----------------------------
# # Regional Management (aggregates by region)
# # -----------------------------
# @app.get("/regions")
# def get_regions():
#     df = load_df()
#     if df.empty:
#         return {"regions": []}

#     df = coerce_columns(df)

#     if "region" not in df.columns:
#         return {"regions": []}

#     q = col(df, "quantity")
#     p = col(df, "price")

#     out = []
#     grp = df.groupby("region", dropna=False)
#     for r, g in grp:
#         total_items = int(g["quantity"].sum()) if "quantity" in g.columns else int(len(g))
#         revenue = float((g["quantity"] * g["price"]).sum()) if q is not None and p is not None else 0.0
#         out.append({
#             "region": "" if pd.isna(r) else str(r),
#             "locations": int(len(g)),
#             "total_items": total_items,
#             "estimated_revenue": round(revenue, 2),
#             "top_category": g["category"].mode().iat[0] if "category" in g.columns and not g["category"].dropna().empty else "",
#         })

#     return {"regions": out}

# # -----------------------------
# # Analytics (category mix, price stats, timeseries if last_updated exists)
# # -----------------------------
# @app.get("/analytics")
# def get_analytics():
#     df = load_df()
#     if df.empty:
#         return {"category_mix": [], "price_stats": {}, "timeseries": []}

#     df = coerce_columns(df)

#     # category mix
#     cat_mix = []
#     if "category" in df.columns and "quantity" in df.columns:
#         mix = df.groupby("category")["quantity"].sum().sort_values(ascending=False)
#         cat_mix = [{"category": str(k), "quantity": int(v)} for k, v in mix.items()]

#     # price stats
#     price_stats = {}
#     if "price" in df.columns:
#         price_stats = {
#             "min": float(df["price"].min()),
#             "max": float(df["price"].max()),
#             "avg": float(df["price"].mean()),
#             "median": float(df["price"].median()),
#         }

#     # timeseries (by last_updated day)
#     timeseries = []
#     if "last_updated" in df.columns and "quantity" in df.columns:
#         ts = df.dropna(subset=["last_updated"]).copy()
#         if not ts.empty:
#             ts["day"] = ts["last_updated"].dt.date
#             agg = ts.groupby("day")["quantity"].sum().sort_index()
#             timeseries = [{"date": str(k), "quantity": int(v)} for k, v in agg.items()]

#     return {"category_mix": cat_mix, "price_stats": price_stats, "timeseries": timeseries}

# # -----------------------------
# # Alerts (low stock, stale items, issues)
# # -----------------------------
# @app.get("/alerts")
# def get_alerts():
#     df = load_df()
#     if df.empty:
#         return {"low_stock": [], "stale_items": [], "issues": []}

#     df = coerce_columns(df)
#     alerts = {"low_stock": [], "stale_items": [], "issues": []}

#     # low stock: quantity <= reorder_level (if both exist)
#     if "quantity" in df.columns and "reorder_level" in df.columns:
#         ls = df[df["quantity"] <= df["reorder_level"]]
#         alerts["low_stock"] = ls.fillna("").to_dict(orient="records")

#     # stale: last_updated older than 30 days (if exists)
#     if "last_updated" in df.columns:
#         now = pd.Timestamp(datetime.utcnow().date())
#         stale = df[pd.to_datetime(df["last_updated"], errors="coerce").dt.date < (now - pd.Timedelta(days=30)).date()]
#         alerts["stale_items"] = stale.fillna("").to_dict(orient="records")

#     # status issues
#     if "status" in df.columns:
#         issues = df[df["status"].astype(str).str.lower().isin(["issue", "blocked", "damaged", "lost"])]
#         alerts["issues"] = issues.fillna("").to_dict(orient="records")

#     return alerts

# # -----------------------------
# # Team Management (workload per manager/owner)
# # -----------------------------
# @app.get("/team")
# def get_team():
#     df = load_df()
#     if df.empty:
#         return {"members": []}

#     df = coerce_columns(df)

#     key = "manager" if "manager" in df.columns else ("owner" if "owner" in df.columns else None)
#     if not key:
#         return {"members": []}

#     q = col(df, "quantity")
#     p = col(df, "price")

#     out = []
#     grp = df.groupby(key, dropna=False)
#     for name, g in grp:
#         items = int(g["quantity"].sum()) if "quantity" in g.columns else int(len(g))
#         value = float((g["quantity"] * g["price"]).sum()) if q is not None and p is not None else 0.0
#         out.append({
#             "name": "" if pd.isna(name) else str(name),
#             "lines": int(len(g)),
#             "items": items,
#             "inventory_value": round(value, 2),
#             "top_category": g["category"].mode().iat[0] if "category" in g.columns and not g["category"].dropna().empty else "",
#         })

#     out = sorted(out, key=lambda x: x["items"], reverse=True)
#     return {"members": out}

# # -----------------------------
# # Reports (simple rollups your UI can render or export)
# # -----------------------------
# @app.get("/reports")
# def get_reports():
#     df = load_df()
#     if df.empty:
#         return {"by_category": [], "by_region": [], "kpis": {}}

#     df = coerce_columns(df)

#     # by category
#     by_category = []
#     if "category" in df.columns and "quantity" in df.columns and "price" in df.columns:
#         g = df.groupby("category", dropna=False).agg(
#             lines=("category", "count"),
#             items=("quantity", "sum"),
#             value=("price", "mean"),
#         ).reset_index()
#         g["value"] = g["value"] * (df["quantity"].mean() if "quantity" in df.columns else 1)
#         by_category = g.fillna("").to_dict(orient="records")

#     # by region
#     by_region = []
#     if "region" in df.columns and "quantity" in df.columns and "price" in df.columns:
#         r = df.groupby("region", dropna=False).agg(
#             lines=("region", "count"),
#             items=("quantity", "sum"),
#             avg_price=("price", "mean"),
#         ).reset_index()
#         by_region = r.fillna("").to_dict(orient="records")

#     # KPIs
#     q = col(df, "quantity")
#     p = col(df, "price")
#     item = col(df, "item_name")

#     kpis = {
#         "total_lines": int(len(df)),
#         "total_items": int(q.sum()) if q is not None else int(len(df)),
#         "unique_products": int(item.nunique()) if item is not None else int(len(df)),
#         "avg_price": float(p.mean()) if p is not None else 0.0,
#     }

#     return {"by_category": by_category, "by_region": by_region, "kpis": kpis}





# new one for the lasts two KPI cards 

import os
from typing import Optional, List
from datetime import datetime

import pandas as pd
from fastapi import FastAPI, UploadFile, File, Query, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import create_engine, inspect
from dotenv import load_dotenv

# -----------------------------
# Setup
# -----------------------------
load_dotenv()
DATABASE_URL = os.getenv("DATABASE_URL")
if not DATABASE_URL:
    # Fallback to provided Neon connection string (for local dev convenience)
    DATABASE_URL = "postgresql://neondb_owner:npg_P2i7YpKIhEto@ep-raspy-tree-a1tib3eq-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"

# Ensure SQLAlchemy uses psycopg (v3) driver when only psycopg is installed
if DATABASE_URL.startswith("postgresql://") and "+" not in DATABASE_URL:
    DATABASE_URL = DATABASE_URL.replace("postgresql://", "postgresql+psycopg://", 1)

USE_SQLITE_FALLBACK = os.getenv("USE_SQLITE_FALLBACK", "0").strip() == "1"

def _mask_url(url: str) -> str:
    try:
        if "@" in url:
            prefix, rest = url.split("@", 1)
            # hide password inside prefix like postgresql://user:pass
            proto, creds = prefix.split("://", 1)
            if ":" in creds:
                user, _pwd = creds.split(":", 1)
                return f"{proto}://{user}:***@{rest}"
    except Exception:
        pass
    return url

def _create_engine_with_optional_fallback(url: str):
    try:
        eng = create_engine(url)
        with eng.connect() as conn:
            pass
        print(f"[DB] Connected: {_mask_url(url)}")
        return eng
    except Exception as e:
        if not USE_SQLITE_FALLBACK:
            print(f"[DB] Connection failed and fallback disabled: {e}")
            raise
        fallback = "sqlite:///./app.db"
        print(f"[DB] Using SQLite fallback at app.db due to: {e}")
        eng = create_engine(fallback)
        return eng

engine = _create_engine_with_optional_fallback(DATABASE_URL)

app = FastAPI(title="inventPRO API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # keep if your frontend runs on a different port
    allow_methods=["*"],
    allow_headers=["*"],
)

TABLE_NAME = "inventory"

# -----------------------------
# Helpers
# -----------------------------
def table_exists(name: str) -> bool:
    insp = inspect(engine)
    return insp.has_table(name)

def load_df() -> pd.DataFrame:
    if not table_exists(TABLE_NAME):
        return pd.DataFrame()
    return pd.read_sql(f'SELECT * FROM "{TABLE_NAME}"', engine)

def coerce_columns(df: pd.DataFrame) -> pd.DataFrame:
    """
    Standardize common column names if user uploads slightly different headers.
    You can extend the mapping below to match your CSVs.
    """
    if df.empty:
        return df

    # lower-case columns and strip spaces
    df = df.rename(columns={c: c.strip().lower() for c in df.columns})

    # alias map (add as needed)
    alias = {
        "item": "item_name",
        "product": "item_name",
        "name": "item_name",
        "qty": "quantity",
        "stock": "quantity",
        "mrp": "price",
        "cost": "price",
        "cat": "category",
        "region_name": "region",
        "owner": "manager",
        "assignee": "manager",
        "lastupdate": "last_updated",
        "discount_applied": "discount",  # extra alias
    }

    df = df.rename(columns={k: v for k, v in alias.items() if k in df.columns})

    # ensure expected dtypes if present
    for col in ["quantity", "price", "reorder_level", "discount"]:
        if col in df.columns:
            df[col] = pd.to_numeric(df[col], errors="coerce").fillna(0).astype(
                int if col in ["quantity", "reorder_level", "discount"] else float
            )

    if "last_updated" in df.columns:
        df["last_updated"] = pd.to_datetime(df["last_updated"], errors="coerce")

    return df

# Safe getters
def col(df: pd.DataFrame, name: str) -> Optional[pd.Series]:
    return df[name] if name in df.columns else None

# -----------------------------
# Health
# -----------------------------
@app.get("/health")
def health_check():
    return {"status": "ok"}

# -----------------------------
# Upload CSV -> DB
# -----------------------------
@app.post("/upload")
async def upload_csv(file: UploadFile = File(...)):
    try:
        raw = pd.read_csv(file.file)
    except Exception:
        file.file.seek(0)
        raw = pd.read_excel(file.file)

    df = coerce_columns(raw)

    # ✅ Ensure last_updated exists
    if "last_updated" not in df.columns:
        import numpy as np
        today = pd.Timestamp.utcnow().normalize()
        # randomly spread over last 30 days
        random_days = np.random.randint(0, 30, size=len(df))
        df["last_updated"] = [today - pd.Timedelta(days=int(d)) for d in random_days]
    else:
        # coerce to datetime safely
        df["last_updated"] = pd.to_datetime(df["last_updated"], errors="coerce").fillna(
            pd.Timestamp.utcnow().normalize()
        )

    # write to DB (replace entire table to keep frontend simple)
    df.to_sql(TABLE_NAME, engine, if_exists="replace", index=False)
    return {
        "message": "File uploaded and stored successfully",
        "rows": int(len(df)),
        "columns": list(df.columns),
    }

# -----------------------------
# -----------------------------
# Dashboard Summary
# -----------------------------
@app.get("/summary")
def get_summary():
    df = load_df()
    if df.empty:
        return {
            "total_items": 0,
            "unique_products": 0,
            "avg_price": 0.0,
            "categories": {},
            "low_stock": 0,
            "discounts": 0,
        }

    df = coerce_columns(df)

    q = col(df, "quantity")
    p = col(df, "price")
    item = col(df, "item_name")

    total_items = int(q.sum()) if q is not None else int(len(df))
    unique_products = int(item.nunique()) if item is not None else int(len(df))
    avg_price = float(p.mean()) if p is not None and len(df) else 0.0

    # ✅ Stock by category: use sum of quantities, not product counts
    categories = (
        df.groupby("category")["quantity"].sum().to_dict()
        if "category" in df.columns and "quantity" in df.columns
        else {}
    )

    # 🔥 Low stock calculation
    low_stock = 0
    if "quantity" in df.columns and "reorder_level" in df.columns:
        low_stock = int((df["quantity"] <= df["reorder_level"]).sum())
    elif "quantity" in df.columns:
        # fallback: quantity <= 5 is considered low stock
        low_stock = int((df["quantity"] <= 5).sum())

    # 🔥 Discounts calculation
    discounts = 0
    if "discount" in df.columns:
        discounts = int((df["discount"] > 0).sum())

    return {
        "total_items": total_items,
        "unique_products": unique_products,
        "avg_price": round(avg_price, 2),
        "categories": categories,
        "low_stock": low_stock,
        "discounts": discounts,
    }

# -----------------------------
# Inventory (list + filters + pagination)
# -----------------------------
@app.get("/inventory")
def get_inventory(
    page: int = Query(1, ge=1),
    page_size: int = Query(25, ge=1, le=500),
    search: Optional[str] = None,
    category: Optional[str] = None,
    region: Optional[str] = None,
    status: Optional[str] = None,
    sort_by: Optional[str] = None,     # e.g., "item_name", "quantity", "price", "last_updated"
    sort_dir: str = Query("asc", pattern="^(asc|desc)$"),
):
    df = load_df()
    if df.empty:
        return {"total": 0, "page": page, "page_size": page_size, "items": []}

    df = coerce_columns(df)

    # filters
    if search:
        s = search.lower()
        cols = [c for c in ["item_name", "sku", "category", "region"] if c in df.columns]
        if cols:
            mask = pd.Series(False, index=df.index)
            for c in cols:
                mask = mask | df[c].astype(str).str.lower().str.contains(s, na=False)
            df = df[mask]

    if category and "category" in df.columns:
        df = df[df["category"].astype(str) == category]

    if region and "region" in df.columns:
        df = df[df["region"].astype(str) == region]

    if status and "status" in df.columns:
        df = df[df["status"].astype(str) == status]

    total = int(len(df))

    # sort
    if sort_by and sort_by in df.columns:
        df = df.sort_values(sort_by, ascending=(sort_dir == "asc"))

    # paginate
    start = (page - 1) * page_size
    end = start + page_size
    items = df.iloc[start:end].fillna("").to_dict(orient="records")

    return {"total": total, "page": page, "page_size": page_size, "items": items}

# -----------------------------
# Regional Management (aggregates by region)
# -----------------------------
@app.get("/regions")
def get_regions():
    df = load_df()
    if df.empty:
        return {"regions": []}

    df = coerce_columns(df)

    if "region" not in df.columns:
        return {"regions": []}

    q = col(df, "quantity")
    p = col(df, "price")

    out = []
    grp = df.groupby("region", dropna=False)
    for r, g in grp:
        total_items = int(g["quantity"].sum()) if "quantity" in g.columns else int(len(g))
        revenue = float((g["quantity"] * g["price"]).sum()) if q is not None and p is not None else 0.0
        out.append({
            "region": "" if pd.isna(r) else str(r),
            "locations": int(len(g)),
            "total_items": total_items,
            "estimated_revenue": round(revenue, 2),
            "top_category": g["category"].mode().iat[0] if "category" in g.columns and not g["category"].dropna().empty else "",
        })

    return {"regions": out}

# -----------------------------
# Analytics (category mix, price stats, timeseries if last_updated exists)
# -----------------------------
@app.get("/analytics")
def get_analytics(period: str = Query("day", pattern="^(day|month|quarter|year)$")):
    df = load_df()
    if df.empty:
        return {"category_mix": [], "price_stats": {}, "timeseries": []}

    df = coerce_columns(df)

    # category mix
    cat_mix = []
    if "category" in df.columns and "quantity" in df.columns:
        mix = df.groupby("category")["quantity"].sum().sort_values(ascending=False)
        cat_mix = [{"category": str(k), "quantity": int(v)} for k, v in mix.items()]

    # price stats
    price_stats = {}
    if "price" in df.columns:
        price_stats = {
            "min": float(df["price"].min()),
            "max": float(df["price"].max()),
            "avg": float(df["price"].mean()),
            "median": float(df["price"].median()),
        }

    # timeseries
    timeseries = []
    if "last_updated" in df.columns and "quantity" in df.columns:
        ts = df.dropna(subset=["last_updated"]).copy()
        if not ts.empty:
            # normalize to datetime
            ts["last_updated"] = pd.to_datetime(ts["last_updated"], errors="coerce")

            if period == "day":
                ts["period"] = ts["last_updated"].dt.date.astype(str)
            elif period == "month":
                ts["period"] = ts["last_updated"].dt.to_period("M").astype(str)
            elif period == "quarter":
                ts["period"] = ts["last_updated"].dt.to_period("Q").astype(str)
            elif period == "year":
                ts["period"] = ts["last_updated"].dt.year.astype(str)

            agg = ts.groupby("period")["quantity"].sum().sort_index()
            timeseries = [{"date": str(k), "quantity": int(v)} for k, v in agg.items()]

    return {"category_mix": cat_mix, "price_stats": price_stats, "timeseries": timeseries}


# -----------------------------
# Alerts (low stock, stale items, issues)
# -----------------------------
@app.get("/alerts")
def get_alerts():
    df = load_df()
    if df.empty:
        return {"low_stock": [], "stale_items": [], "issues": []}

    df = coerce_columns(df)
    alerts = {"low_stock": [], "stale_items": [], "issues": []}

    # low stock: quantity <= reorder_level (if both exist)
    if "quantity" in df.columns and "reorder_level" in df.columns:
        ls = df[df["quantity"] <= df["reorder_level"]]
        alerts["low_stock"] = ls.fillna("").to_dict(orient="records")

    # stale: last_updated older than 30 days (if exists)
    if "last_updated" in df.columns:
        now = pd.Timestamp(datetime.utcnow().date())
        stale = df[pd.to_datetime(df["last_updated"], errors="coerce").dt.date < (now - pd.Timedelta(days=30)).date()]
        alerts["stale_items"] = stale.fillna("").to_dict(orient="records")

    # status issues
    if "status" in df.columns:
        issues = df[df["status"].astype(str).str.lower().isin(["issue", "blocked", "damaged", "lost"])]
        alerts["issues"] = issues.fillna("").to_dict(orient="records")

    return alerts

# -----------------------------
# Team Management (workload per manager/owner)
# -----------------------------
@app.get("/team")
def get_team():
    df = load_df()
    if df.empty:
        return {"members": []}

    df = coerce_columns(df)

    key = "manager" if "manager" in df.columns else ("owner" if "owner" in df.columns else None)
    if not key:
        return {"members": []}

    q = col(df, "quantity")
    p = col(df, "price")

    out = []
    grp = df.groupby(key, dropna=False)
    for name, g in grp:
        items = int(g["quantity"].sum()) if "quantity" in g.columns else int(len(g))
        value = float((g["quantity"] * g["price"]).sum()) if q is not None and p is not None else 0.0
        out.append({
            "name": "" if pd.isna(name) else str(name),
            "lines": int(len(g)),
            "items": items,
            "inventory_value": round(value, 2),
            "top_category": g["category"].mode().iat[0] if "category" in g.columns and not g["category"].dropna().empty else "",
        })

    out = sorted(out, key=lambda x: x["items"], reverse=True)
    return {"members": out}

# -----------------------------
# Reports (simple rollups your UI can render or export)
# -----------------------------
@app.get("/reports")
def get_reports():
    df = load_df()
    if df.empty:
        return {"by_category": [], "by_region": [], "kpis": {}}

    df = coerce_columns(df)

    # by category
    by_category = []
    if "category" in df.columns and "quantity" in df.columns and "price" in df.columns:
        g = df.groupby("category", dropna=False).agg(
            lines=("category", "count"),
            items=("quantity", "sum"),
            value=("price", "mean"),
        ).reset_index()
        g["value"] = g["value"] * (df["quantity"].mean() if "quantity" in df.columns else 1)
        by_category = g.fillna("").to_dict(orient="records")

    # by region
    by_region = []
    if "region" in df.columns and "quantity" in df.columns and "price" in df.columns:
        r = df.groupby("region", dropna=False).agg(
            lines=("region", "count"),
            items=("quantity", "sum"),
            avg_price=("price", "mean"),
        ).reset_index()
        by_region = r.fillna("").to_dict(orient="records")

    # KPIs
    q = col(df, "quantity")
    p = col(df, "price")
    item = col(df, "item_name")

    kpis = {
        "total_lines": int(len(df)),
        "total_items": int(q.sum()) if q is not None else int(len(df)),
        "unique_products": int(item.nunique()) if item is not None else int(len(df)),
        "avg_price": float(p.mean()) if p is not None else 0.0,
    }

    return {"by_category": by_category, "by_region": by_region, "kpis": kpis}



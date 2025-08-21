📦 inventPRO

A full-stack inventory management system with CSV upload, backend processing, and an interactive dashboard featuring KPIs, charts, and a 3D globe 🌍.

✨ Features

📂 CSV Upload → Processes inventory data through backend → Updates dashboard

📊 Dynamic Dashboard with KPIs, category-wise insights, and performance charts

🌍 Interactive 3D Globe showing locations with zoom-in/zoom-out animations

⚡ Full-stack Integration – React frontend + Python backend

🔔 Low Stock Alerts and other business insights

🎨 Modern UI with TailwindCSS, Recharts, and animations

🛠️ Tech Stack

Frontend (React):

React + TailwindCSS

Recharts (for charts & graphs)

react-globe.gl (3D globe)

Backend (Python):

FastAPI / Flask (whichever you’re using in main.py)

Pandas (CSV handling)

Uvicorn (if FastAPI)

📂 Project Structure
inventPRO/
│── backend/          # Python backend
│   ├── app/          # API logic
│   ├── data/         # Sample / uploaded CSV files
│   ├── main.py       # Entry point
│   ├── requirements.txt
│   └── venv/         # Virtual environment (ignored in git)
│
│── frontend/         # React frontend
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── tailwind.config.js
│
└── README.md         # Documentation

🚀 Getting Started
1️⃣ Clone the repo
git clone https://github.com/YOUR_USERNAME/inventPRO.git
cd inventPRO

2️⃣ Backend Setup (Python)
cd backend
python -m venv venv
venv\Scripts\activate    # (Windows)
source venv/bin/activate # (Linux/Mac)

pip install -r requirements.txt


Run backend:

python main.py

3️⃣ Frontend Setup (React)
cd frontend
npm install
npm start

4️⃣ Environment Variables

Create a .env file in backend/:

DB_URL=your_database_url
SECRET_KEY=your_secret_key


Create a .env in frontend/ if needed for API URL:

REACT_APP_API_URL=http://localhost:5000

🐳 Deployment (Optional with Docker)

You can containerize both backend & frontend with Docker. Example docker-compose.yml will come later.

📸 Screenshots (Optional)

Add screenshots of dashboard, CSV upload, and globe here.

📜 License

MIT License – feel free to use and modify.
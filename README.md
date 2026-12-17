# Stock-Market

## TradeTrend demo

This Flask application displays an educational order-block dashboard using
illustrative sample data only. It does not show live prices, connect to brokers,
or place trades. Multi-user FYERS access is not available until third-party app
approval is granted.

### Run locally on Windows

```powershell
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe app.py
```

Open <http://127.0.0.1:5000/>.

### Deploy to Render

Push this repository to GitHub, then create a Blueprint in Render from that
repository. Render will use `render.yaml` to build and start the web service.
When deployment completes, Render will provide an HTTPS `onrender.com` URL.
The public deployment remains demo-only; do not add broker credentials.
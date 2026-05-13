import os
import json
import base64
import smtplib
from datetime import datetime
from pathlib import Path
from email.mime.text import MIMEText

import yfinance as yf
from apscheduler.schedulers.background import BackgroundScheduler

from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from openai import OpenAI


# =========================
# ENV SETTINGS
# =========================

load_dotenv()

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")

ALERT_EMAIL_FROM = os.getenv("ALERT_EMAIL_FROM")
ALERT_EMAIL_PASSWORD = os.getenv("ALERT_EMAIL_PASSWORD")
ALERT_EMAIL_TO = os.getenv("ALERT_EMAIL_TO")

SMTP_HOST = os.getenv("SMTP_HOST", "smtp.gmail.com")
SMTP_PORT = int(os.getenv("SMTP_PORT", "587"))

ALERT_PERCENT = float(os.getenv("ALERT_PERCENT", "3"))
CHECK_INTERVAL_MINUTES = int(os.getenv("CHECK_INTERVAL_MINUTES", "60"))

WATCHLIST_FILE = Path("watchlist.json")


client = OpenAI(
    api_key=OPENAI_API_KEY,
    timeout=45
)


# =========================
# FASTAPI APP
# =========================

app = FastAPI(title="InvestSnap AI Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =========================
# BASIC ROUTE
# =========================

@app.get("/")
def home():
    return {
        "message": "InvestSnap AI Backend is running"
    }


# =========================
# EMAIL FUNCTIONS
# =========================

def send_email(to_email: str, subject: str, body: str):
    if not ALERT_EMAIL_FROM or not ALERT_EMAIL_PASSWORD:
        print("Email skipped: missing ALERT_EMAIL_FROM or ALERT_EMAIL_PASSWORD in .env")
        return False

    if not to_email:
        print("Email skipped: missing recipient email")
        return False

    message = MIMEText(body, "plain", "utf-8")
    message["Subject"] = subject
    message["From"] = ALERT_EMAIL_FROM
    message["To"] = to_email

    try:
        with smtplib.SMTP(SMTP_HOST, SMTP_PORT) as server:
            server.starttls()
            server.login(ALERT_EMAIL_FROM, ALERT_EMAIL_PASSWORD)
            server.send_message(message)

        print(f"Email sent to {to_email}")
        return True

    except Exception as e:
        print(f"Failed to send email: {e}")
        return False


@app.post("/send-welcome-email")
async def send_welcome_email(data: dict):
    email = data.get("email")
    username = data.get("username", "there")

    subject = "Welcome to InvestSnap AI"

    body = f"""
Hello {username},

Welcome to InvestSnap AI 👋

Your account is now connected to the app.

You can now upload an investment screenshot and get an AI-powered market explanation.

InvestSnap AI helps you understand:
- What asset appears in your screenshot
- Basic market status
- Risk level
- Recent movement
- What to check before making decisions

Important:
This is not investment advice.
This tool is for educational and informational purposes only.

InvestSnap AI
"""

    sent = send_email(email, subject, body)

    return {
        "success": sent,
        "message": "Welcome email sent" if sent else "Welcome email was not sent"
    }


# =========================
# GENERAL HELPERS
# =========================

def safe_json_loads(text: str):
    try:
        return json.loads(text)
    except Exception:
        start = text.find("{")
        end = text.rfind("}") + 1

        if start >= 0 and end > start:
            return json.loads(text[start:end])

        raise


def normalize_ticker(ticker: str):
    if not ticker:
        return "לא זוהה"

    clean = ticker.strip().upper()

    aliases = {
        "BTC": "BTC-USD",
        "BITCOIN": "BTC-USD",
        "ETH": "ETH-USD",
        "ETHEREUM": "ETH-USD",
        "TESLA": "TSLA",
        "APPLE": "AAPL",
        "NVIDIA": "NVDA",
        "GOOGLE": "GOOGL",
        "META": "META",
        "AMAZON": "AMZN",
        "MICROSOFT": "MSFT",
        "VOO": "VOO",
        "SPY": "SPY",
        "QQQ": "QQQ",
    }

    return aliases.get(clean, clean)


def get_market_data(ticker: str):
    ticker = normalize_ticker(ticker)

    if not ticker or ticker == "לא זוהה":
        return {
            "market_data_status": "לא נמצא סימול לחיפוש מידע שוק"
        }

    try:
        stock = yf.Ticker(ticker)

        history = stock.history(period="1mo")
        info = stock.info

        latest_price = "לא זוהה"
        one_month_change = "לא זוהה"
        history_direction = "לא זוהה"

        if not history.empty:
            first_close = float(history["Close"].iloc[0])
            last_close = float(history["Close"].iloc[-1])

            latest_price = round(last_close, 2)

            if first_close > 0:
                change_percent = ((last_close - first_close) / first_close) * 100
                one_month_change = f"{round(change_percent, 2)}%"

                if change_percent > 3:
                    history_direction = "מגמת עלייה בחודש האחרון"
                elif change_percent < -3:
                    history_direction = "מגמת ירידה בחודש האחרון"
                else:
                    history_direction = "מגמה יחסית יציבה בחודש האחרון"

        news_items = []

        try:
            news = stock.news[:5]

            for item in news:
                news_items.append({
                    "title": item.get("title", ""),
                    "publisher": item.get("publisher", ""),
                    "link": item.get("link", "")
                })
        except Exception:
            news_items = []

        return {
            "market_data_status": "נמצא מידע שוק",
            "ticker": ticker,
            "company_name": info.get("longName", "לא זוהה"),
            "sector": info.get("sector", "לא זוהה"),
            "latest_price": latest_price,
            "one_month_change": one_month_change,
            "history_direction": history_direction,
            "news": news_items
        }

    except Exception as e:
        return {
            "market_data_status": "שגיאה בשליפת מידע שוק",
            "error": str(e)
        }


# =========================
# AI IMAGE ANALYSIS
# =========================

@app.post("/analyze-image")
async def analyze_image(file: UploadFile = File(...)):
    image_bytes = await file.read()
    image_base64 = base64.b64encode(image_bytes).decode("utf-8")

    try:
        vision_response = client.responses.create(
            model="gpt-4o-mini",
            input=[
                {
                    "role": "user",
                    "content": [
                        {
                            "type": "input_text",
                            "text": """
אתה קורא צילום מסך של השקעה.

תזהה לבד מה מופיע בתמונה:
- שם ההשקעה
- סימול אם מופיע
- האם זה מניה, ETF, קריפטו, מדד או קרן
- מחיר שמופיע בתמונה
- שינוי יומי
- מה רואים בגרף

תחזיר רק JSON תקין במבנה הבא:

{
  "asset_name": "",
  "ticker": "",
  "asset_type": "",
  "detected_price": "",
  "daily_change": "",
  "chart_trend": "",
  "what_you_see": "",
  "confidence": ""
}

אם לא זיהית משהו, כתוב "לא זוהה".

חשוב:
אם מדובר בקריפטו:
Bitcoin = BTC-USD
Ethereum = ETH-USD

אם מופיע VOO, ticker = "VOO".
אם מופיע Tesla, ticker = "TSLA".
אם מופיע Apple, ticker = "AAPL".
אם מופיע Nvidia, ticker = "NVDA".
"""
                        },
                        {
                            "type": "input_image",
                            "image_url": f"data:{file.content_type};base64,{image_base64}"
                        }
                    ]
                }
            ]
        )

        detected_text = vision_response.output_text
        detected_data = safe_json_loads(detected_text)

        ticker = normalize_ticker(detected_data.get("ticker", "לא זוהה"))
        detected_data["ticker"] = ticker

        market_data = get_market_data(ticker)

        final_response = client.responses.create(
            model="gpt-4o-mini",
            input=[
                {
                    "role": "user",
                    "content": f"""
אתה מנתח השקעה עבור משתמש בעברית.

חשוב מאוד:
אסור לתת ייעוץ השקעות חד משמעי.
אסור לכתוב "תקנה" או "תמכור".
אסור להבטיח שההשקעה תעלה או תרד.
מותר לכתוב:
- נראה חיובי / שלילי / מעורב
- כדאי לעקוב
- רמת סיכון
- מה לבדוק לפני החלטה

נתוני זיהוי מהתמונה:
{json.dumps(detected_data, ensure_ascii=False)}

מידע שוק שנמצא:
{json.dumps(market_data, ensure_ascii=False)}

תחזיר רק JSON תקין במבנה הבא:

{{
  "asset_name": "",
  "ticker": "",
  "asset_type": "",
  "detected_price": "",
  "daily_change": "",
  "latest_market_price": "",
  "one_month_change": "",
  "chart_trend": "",
  "market_status": "",
  "risk": "",
  "ai_score": "",
  "news_summary": "",
  "summary": "",
  "possible_direction": "",
  "what_to_watch": "",
  "confidence": "",
  "disclaimer": "אין לראות במידע זה ייעוץ השקעות. זה כלי עזר לניתוח מידע בלבד."
}}
"""
                }
            ]
        )

        final_text = final_response.output_text
        final_data = safe_json_loads(final_text)

        return final_data

    except Exception as e:
        return {
            "asset_name": "שגיאה",
            "ticker": "שגיאה",
            "asset_type": "שגיאה",
            "detected_price": "שגיאה",
            "daily_change": "שגיאה",
            "latest_market_price": "שגיאה",
            "one_month_change": "שגיאה",
            "chart_trend": "שגיאה",
            "market_status": "שגיאה",
            "risk": "שגיאה",
            "ai_score": "שגיאה",
            "news_summary": "שגיאה",
            "summary": f"שגיאה בניתוח: {str(e)}",
            "possible_direction": "שגיאה",
            "what_to_watch": "שגיאה",
            "confidence": "שגיאה",
            "disclaimer": "אין לראות במידע זה ייעוץ השקעות. זה כלי עזר לניתוח מידע בלבד."
        }


# =========================
# WATCHLIST STORAGE
# =========================

def load_watchlist():
    if not WATCHLIST_FILE.exists():
        return []

    try:
        return json.loads(WATCHLIST_FILE.read_text(encoding="utf-8"))
    except Exception:
        return []


def save_watchlist(items):
    WATCHLIST_FILE.write_text(
        json.dumps(items, ensure_ascii=False, indent=2),
        encoding="utf-8"
    )


def get_latest_price(ticker: str):
    ticker = normalize_ticker(ticker)

    try:
        stock = yf.Ticker(ticker)
        history = stock.history(period="2d")

        if history.empty:
            return None

        return float(history["Close"].iloc[-1])

    except Exception as e:
        print(f"Failed to fetch price for {ticker}: {e}")
        return None


def check_watchlist_alerts():
    watchlist = load_watchlist()

    if not watchlist:
        print("Watchlist is empty")
        return

    updated_watchlist = []

    for item in watchlist:
        ticker = item.get("ticker")
        asset_name = item.get("asset_name", ticker)
        last_price = item.get("last_price")
        user_email = item.get("email") or ALERT_EMAIL_TO

        if not ticker:
            updated_watchlist.append(item)
            continue

        current_price = get_latest_price(ticker)

        if current_price is None:
            updated_watchlist.append(item)
            continue

        item["last_checked"] = datetime.now().isoformat()
        item["current_price"] = current_price

        if last_price:
            change_percent = ((current_price - last_price) / last_price) * 100
            item["last_change_percent"] = round(change_percent, 2)

            if abs(change_percent) >= ALERT_PERCENT:
                direction = "increased" if change_percent > 0 else "decreased"

                subject = f"InvestSnap AI Alert - {asset_name}"

                body = f"""
Hello,

A significant change was detected in an asset from your watchlist.

Asset: {asset_name}
Ticker: {ticker}

Previous price: {round(last_price, 2)}
Current price: {round(current_price, 2)}
Change: {round(change_percent, 2)}%

The asset has {direction} by more than {ALERT_PERCENT}% since the last check.

Please open InvestSnap AI and review an updated analysis.

Important:
This is not investment advice.
This is an informational alert only.

InvestSnap AI
"""

                send_email(user_email, subject, body)

        item["last_price"] = current_price
        updated_watchlist.append(item)

    save_watchlist(updated_watchlist)


@app.post("/watchlist/add")
async def add_to_watchlist(item: dict):
    watchlist = load_watchlist()

    ticker = normalize_ticker(item.get("ticker"))
    asset_name = item.get("asset_name", ticker)
    email = item.get("email")

    if not ticker or ticker == "לא זוהה":
        return {
            "success": False,
            "message": "Missing ticker"
        }

    for existing in watchlist:
        if existing.get("ticker") == ticker and existing.get("email") == email:
            return {
                "success": True,
                "message": "Already in watchlist",
                "watchlist": watchlist
            }

    current_price = get_latest_price(ticker)

    new_item = {
        "ticker": ticker,
        "asset_name": asset_name,
        "email": email,
        "last_price": current_price,
        "current_price": current_price,
        "last_change_percent": 0,
        "created_at": datetime.now().isoformat(),
        "last_checked": datetime.now().isoformat()
    }

    watchlist.append(new_item)
    save_watchlist(watchlist)

    return {
        "success": True,
        "message": "Added to watchlist",
        "watchlist": watchlist
    }


@app.get("/watchlist")
def get_watchlist():
    return {
        "watchlist": load_watchlist()
    }


@app.delete("/watchlist/{ticker}")
def remove_from_watchlist(ticker: str):
    ticker = normalize_ticker(ticker)

    watchlist = load_watchlist()
    updated = [item for item in watchlist if item.get("ticker") != ticker]

    save_watchlist(updated)

    return {
        "success": True,
        "watchlist": updated
    }


@app.post("/watchlist/check-now")
def check_now():
    check_watchlist_alerts()

    return {
        "success": True,
        "message": "Watchlist checked"
    }


# =========================
# BACKGROUND SCHEDULER
# =========================

scheduler = BackgroundScheduler()

scheduler.add_job(
    check_watchlist_alerts,
    "interval",
    minutes=CHECK_INTERVAL_MINUTES
)

scheduler.start()
import requests
import os

BASE_URL = "http://localhost:8000/api/v1"
ADMIN_EMAIL = "admin@quantvision.com"
ADMIN_PASSWORD = "adminpassword123"

def test_reports():
    # 1. Login to get token
    print("Logging in...")
    res = requests.post(f"{BASE_URL}/auth/login", data={"username": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
    if res.status_code != 200:
        print(f"Login failed: {res.text}")
        return
    
    token = res.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}
    
    ticker = "AAPL"
    
    # 2. Test PDF generation
    print(f"Generating PDF report for {ticker}...")
    pdf_res = requests.get(f"{BASE_URL}/stocks/report/generate/{ticker}?format=pdf", headers=headers)
    if pdf_res.status_code == 200:
        with open("test_report.pdf", "wb") as f:
            f.write(pdf_res.content)
        print("✅ PDF generated successfully: test_report.pdf")
    else:
        print(f"❌ PDF failed: {pdf_res.text}")

    # 3. Test DOCX generation
    print(f"Generating DOCX report for {ticker}...")
    docx_res = requests.get(f"{BASE_URL}/stocks/report/generate/{ticker}?format=docx", headers=headers)
    if docx_res.status_code == 200:
        with open("test_report.docx", "wb") as f:
            f.write(docx_res.content)
        print("✅ DOCX generated successfully: test_report.docx")
    else:
        print(f"❌ DOCX failed: {docx_res.text}")

if __name__ == "__main__":
    test_reports()

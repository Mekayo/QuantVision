import os
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from docx import Document
from io import BytesIO
from datetime import datetime

class ReportService:
    @staticmethod
    def generate_pdf(ticker: str, history: list, forecast: dict, anomalies: dict) -> BytesIO:
        buffer = BytesIO()
        doc = SimpleDocTemplate(buffer, pagesize=letter)
        styles = getSampleStyleSheet()
        
        # Custom Styles
        title_style = ParagraphStyle(
            'TitleStyle',
            parent=styles['Heading1'],
            fontSize=24,
            textColor=colors.HexColor("#3b82f6"),
            spaceAfter=20
        )
        
        elements = []
        
        # Title
        elements.append(Paragraph(f"QuantVision Analysis: {ticker}", title_style))
        elements.append(Paragraph(f"Generated on {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}", styles['Normal']))
        elements.append(Spacer(1, 20))
        
        # Summary
        elements.append(Paragraph("Executive Summary", styles['Heading2']))
        summary_text = (
            f"This institutional-grade report provides a quantitative analysis for {ticker}. "
            f"Our predictive models have processed historical data and identified key market triggers."
        )
        elements.append(Paragraph(summary_text, styles['Normal']))
        elements.append(Spacer(1, 15))
        
        # Forecasting Data
        if forecast:
            elements.append(Paragraph("Predictive Analytics (30-Day Forecast)", styles['Heading2']))
            forecast_data = [["Day", "Price Prediction"]]
            for i, price in enumerate(forecast.get('forecast', [])[:10]): # Show first 10
                forecast_data.append([f"Day {i+1}", f"${price:.2f}"])
            
            t = Table(forecast_data, colWidths=[100, 150])
            t.setStyle(TableStyle([
                ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor("#3b82f6")),
                ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
                ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
                ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
                ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
                ('GRID', (0, 0), (-1, -1), 1, colors.grey)
            ]))
            elements.append(t)
            elements.append(Spacer(1, 15))
            
        # Anomalies
        if anomalies and anomalies.get('anomaly_dates'):
            elements.append(Paragraph("Anomaly Detection Log", styles['Heading2']))
            anom_text = f"Identified {len(anomalies['anomaly_dates'])} significant price triggers in the last cycle."
            elements.append(Paragraph(anom_text, styles['Normal']))
            
            anom_data = [["Date", "Classification"]]
            for date in anomalies['anomaly_dates'][-5:]: # Show last 5
                anom_data.append([date, "Trigger Detected"])
            
            t_anom = Table(anom_data, colWidths=[150, 150])
            t_anom.setStyle(TableStyle([
                ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor("#ef4444")),
                ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
                ('GRID', (0, 0), (-1, -1), 1, colors.grey)
            ]))
            elements.append(t_anom)
            
        doc.build(elements)
        buffer.seek(0)
        return buffer

    @staticmethod
    def generate_docx(ticker: str, history: list, forecast: dict, anomalies: dict) -> BytesIO:
        document = Document()
        header = document.add_heading('', 0)
        run = header.add_run(f'QuantVision Analysis: {ticker}')
        
        document.add_paragraph(f"Report Generated: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
        
        document.add_heading('Executive Summary', level=1)
        document.add_paragraph(
            f"Quantitative analysis report for the financial instrument {ticker}. "
            "Model parameters: Auto-ARIMA (Forecasting) & Isolation Forest (Anomalies)."
        )
        
        if forecast:
            document.add_heading('Predictive Insights', level=1)
            table = document.add_table(rows=1, cols=2)
            hdr_cells = table.rows[0].cells
            hdr_cells[0].text = 'Window'
            hdr_cells[1].text = 'Valuation ($)'
            for i, price in enumerate(forecast.get('forecast', [])[:10]):
                row_cells = table.add_row().cells
                row_cells[0].text = f"Day {i+1}"
                row_cells[1].text = f"${price:.2f}"
                
        if anomalies and anomalies.get('anomaly_dates'):
            document.add_heading('System Triggers', level=1)
            for date in anomalies['anomaly_dates'][-5:]:
                document.add_paragraph(f"• {date}: Significant market movement detected.", style='List Bullet')
                
        buffer = BytesIO()
        document.save(buffer)
        buffer.seek(0)
        return buffer

report_service = ReportService()

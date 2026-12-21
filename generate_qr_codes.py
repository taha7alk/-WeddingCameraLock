#!/usr/bin/env python3
import qrcode
from PIL import Image, ImageDraw, ImageFont
from reportlab.lib.pagesizes import letter, A4
from reportlab.lib.units import inch
from reportlab.pdfgen import canvas
from io import BytesIO
import os

# Create output directory if it doesn't exist
output_dir = "C:\\Users\\User\\RANDOM\\WeddingCameraLock\\wedding-qr-codes"
os.makedirs(output_dir, exist_ok=True)

# Generate QR codes
def generate_qr_code(data, filename):
    """Generate a QR code and save as PNG"""
    qr = qrcode.QRCode(
        version=1,
        error_correction=qrcode.constants.ERROR_CORRECT_H,
        box_size=10,
        border=2,
    )
    qr.add_data(data)
    qr.make(fit=True)
    
    img = qr.make_image(fill_color="black", back_color="white")
    filepath = os.path.join(output_dir, filename)
    img.save(filepath)
    print("Generated: " + filepath)
    return img

# Generate both QR codes
print("Generating QR Codes...")
print("-" * 50)

entry_qr = generate_qr_code("WEDDING-ENTRY", "wedding-entry-qr.png")
exit_qr = generate_qr_code("WEDDING-EXIT", "wedding-exit-qr.png")

print("-" * 50)

# Create PDF with both QR codes
print("\nCreating PDF...")

pdf_path = os.path.join(output_dir, "Wedding_QR_Codes.pdf")
c = canvas.Canvas(pdf_path, pagesize=letter)
width, height = letter

# Title
c.setFont("Helvetica-Bold", 24)
c.drawString(1*inch, height - 1*inch, "Wedding Camera Lock")
c.setFont("Helvetica", 12)
c.drawString(1*inch, height - 1.3*inch, "QR Codes for Guest Camera Control")

# Entry QR Code Section
c.setFont("Helvetica-Bold", 14)
c.drawString(1*inch, height - 2.5*inch, "ENTRY QR Code")
c.setFont("Helvetica", 10)
c.drawString(1*inch, height - 2.7*inch, "Scan when ENTERING the wedding hall")

# Save Entry QR image
entry_qr_path = os.path.join(output_dir, "wedding-entry-qr.png")
c.drawImage(entry_qr_path, 1.5*inch, height - 4.5*inch, width=2*inch, height=2*inch)

# Exit QR Code Section
c.setFont("Helvetica-Bold", 14)
c.drawString(1*inch, height - 5.2*inch, "EXIT QR Code")
c.setFont("Helvetica", 10)
c.drawString(1*inch, height - 5.4*inch, "Scan when EXITING the wedding hall")

# Save Exit QR image
exit_qr_path = os.path.join(output_dir, "wedding-exit-qr.png")
c.drawImage(exit_qr_path, 4*inch, height - 4.5*inch, width=2*inch, height=2*inch)

# Instructions
c.setFont("Helvetica-Bold", 12)
c.drawString(1*inch, height - 6*inch, "Instructions:")
c.setFont("Helvetica", 10)
instructions = [
    "1. Print this document or display on screens",
    "2. Place ENTRY QR code at the wedding hall entrance",
    "3. Place EXIT QR code at the wedding hall exit",
    "4. Guests scan the codes with their phones using the app",
    "5. App URL: https://weddingcameralock.vercel.app",
]

y_pos = height - 6.3*inch
for instruction in instructions:
    c.drawString(1.2*inch, y_pos, instruction)
    y_pos -= 0.25*inch

# Footer
c.setFont("Helvetica", 8)
c.drawString(1*inch, 0.5*inch, "Wedding Camera Lock v1.0.0 - Guest Privacy Protection System")

# Save PDF
c.save()
print("PDF created: " + pdf_path)

print("\n" + "=" * 50)
print("QR CODE GENERATION COMPLETE!")
print("=" * 50)
print("\nOutput folder: " + output_dir)
print("\nFiles created:")
print("1. Wedding_QR_Codes.pdf")
print("2. wedding-entry-qr.png")
print("3. wedding-exit-qr.png")
print("\nApp URL: https://weddingcameralock.vercel.app")
print("\nReady to use at your wedding!")

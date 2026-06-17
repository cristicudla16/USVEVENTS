import qrcode
from io import BytesIO
import base64
from typing import Optional


class QRCodeService:
    """Service for generating QR codes for event attendance."""
    
    @staticmethod
    def generate_event_qr(event_id: str) -> str:
        """Generate QR code for event attendance."""
        try:
            # Create QR code with event ID
            qr = qrcode.QRCode(
                version=1,
                error_correction=qrcode.constants.ERROR_CORRECT_L,
                box_size=10,
                border=4,
            )
            qr.add_data(f"event:{event_id}")
            qr.make(fit=True)
            
            # Convert to image
            img = qr.make_image(fill_color="black", back_color="white")
            
            # Convert to base64
            buffer = BytesIO()
            img.save(buffer, format="PNG")
            img_str = base64.b64encode(buffer.getvalue()).decode()
            
            return f"data:image/png;base64,{img_str}"
        except Exception as e:
            raise Exception(f"QR code generation failed: {str(e)}")
    
    @staticmethod
    def parse_event_qr(qr_data: str) -> Optional[str]:
        """Parse QR code data to extract event ID."""
        try:
            if qr_data.startswith("event:"):
                return qr_data.replace("event:", "")
            return None
        except Exception as e:
            raise Exception(f"QR code parsing failed: {str(e)}")

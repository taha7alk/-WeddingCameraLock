/**
 * QR Code Generator Utility
 * Use this to generate QR codes for wedding guests
 * Each QR code should contain a unique guest ID
 */

export class QRCodeGenerator {
  /**
   * Generate QR code data for a guest
   * @param guestId - Unique identifier for the guest (name, ID, etc.)
   * @returns QR code data string
   */
  public static generateQRCodeData(guestId: string): string {
    // Simple format: each QR code is just the guest ID
    // For production, you might add:
    // - Timestamp
    // - Encryption
    // - Venue information
    return guestId.trim();
  }

  /**
   * Generate multiple QR codes for a list of guests
   * @param guests - Array of guest IDs
   * @returns Array of QR code data strings
   */
  public static generateBulkQRCodes(guests: string[]): string[] {
    return guests.map((guest) => this.generateQRCodeData(guest));
  }

  /**
   * Validate QR code format
   * @param data - QR code data to validate
   * @returns true if valid, false otherwise
   */
  public static validateQRCodeData(data: string): boolean {
    // Check if data is not empty and reasonable length
    return data.length > 0 && data.length < 500 && !data.includes('\n');
  }

  /**
   * Example: Generate sample QR codes
   * Usage: Run this locally to get QR code data, then use an online QR generator
   */
  public static generateSampleQRCodes(): void {
    const sampleGuests = ['GUEST-001', 'GUEST-002', 'GUEST-003'];
    const qrCodes = this.generateBulkQRCodes(sampleGuests);

    console.log('Generated QR Code Data:');
    qrCodes.forEach((code, index) => {
      console.log(`QR Code ${index + 1}: ${code}`);
    });

    console.log(
      '\nTo generate actual QR codes, use an online tool like:'
    );
    console.log('- https://www.qr-code-generator.com/');
    console.log('- https://qr.io/');
    console.log('- Or use: https://goqr.me/ and import the data above');
  }
}

// Export for use in other modules
export default QRCodeGenerator;

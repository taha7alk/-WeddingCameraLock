# Wedding Camera Lock - Admin Guide

## Quick Setup Guide for Wedding Organizers

### Pre-Wedding Setup (2-3 days before)

#### 1. Install the App on Guest Phones

```bash
# Generate Android APK or iOS build
npm run android    # For Android
npm run ios        # For iOS (macOS only)

# Or use Expo Go app for quick testing
expo start
```

#### 2. Create QR Codes

**Choose one method:**

**Method A: Online QR Generator (Easiest)**

1. Visit https://www.qr-code-generator.com/
2. Create Entry QR Code:
   - Text: `WEDDING-ENTRY` (or any unique string)
   - Size: Large (suitable for printing)
   - Print 2-3 copies for the entrance

3. Create Exit QR Code:
   - Text: `WEDDING-EXIT` (or any unique string)
   - Size: Large
   - Print 2-3 copies for the exit

**Method B: Command Line (Using Node.js)**

```bash
# Install global QR tool
npm install -g qrcode

# Generate Entry QR code
qrcode "WEDDING-ENTRY" > entry-qr.png

# Generate Exit QR code
qrcode "WEDDING-EXIT" > exit-qr.png

# Then print the PNG files
```

**Method C: Python Script**

```python
import qrcode

def create_qr_code(data, filename):
    qr = qrcode.QRCode(
        version=1,
        error_correction=qrcode.constants.ERROR_CORRECT_L,
        box_size=10,
        border=4,
    )
    qr.add_data(data)
    qr.make(fit=True)
    img = qr.make_image(fill_color="black", back_color="white")
    img.save(filename)
    print(f"QR code saved as {filename}")

# Generate Entry and Exit QR codes
create_qr_code("WEDDING-ENTRY", "entry-qr.png")
create_qr_code("WEDDING-EXIT", "exit-qr.png")
```

**Method D: Using Go QR Me (No Installation)**

1. Visit: https://goqr.me/
2. Enter `WEDDING-ENTRY` in the text field
3. Click "DOWNLOAD" to save as PNG
4. Repeat for `WEDDING-EXIT`

#### 3. Print QR Codes

- Print Entry QR code at **A4/Letter size** (8.5" x 11")
- Print Exit QR code at **A4/Letter size**
- Recommended: 2 copies of each
- Use high-quality paper or cardstock
- Laminate for durability (optional)

#### 4. Set Up Physical Locations

**At Entrance:**
- Mount Entry QR code on a stand or wall
- Height: Eye level (~5-6 feet)
- Ensure good lighting
- Keep area clear for scanning

**At Exit:**
- Mount Exit QR code similarly
- Label both QR codes:
  - "📸 Scan to Lock Camera - Entry"
  - "🔓 Scan to Unlock Camera - Exit"

### On Wedding Day

#### Morning Setup (30 mins before guests arrive)

1. **Test the App**
   - Open app on a test phone
   - Scan Entry QR code → Should show "✓ Entered Successfully"
   - Verify camera is locked (red border around status)
   - Scan Exit QR code → Should show "✓ Exited Successfully"
   - Verify camera is unlocked (green border)

2. **Brief Entrance Staff**
   - Show staff how QR codes work
   - Have them scan a test QR on their phone
   - Explain: "Guest scans Entry → Camera locks"

3. **Check Lighting**
   - Ensure QR codes are well-lit
   - Test with phone camera to verify readability
   - Adjust if needed (angle, brightness, distance)

#### During Event

**What to Tell Guests:**

```
"Welcome! As we start, please scan this QR code with your phone.
This will lock your camera to protect everyone's privacy during the
ceremony and reception. You can unlock it when you leave.

Please: DO NOT take photos without scanning the exit QR code first.
Thank you for respecting our privacy wishes!"
```

**Troubleshooting On-the-Spot:**

| Issue | Solution |
|-------|----------|
| Camera won't scan QR | Adjust angle, increase lighting, clean lens |
| App crashes | Restart app, reinstall if needed |
| Camera still locked | Tap Emergency Unlock (red button) |
| App won't open | Restart phone, check storage space |
| QR code damaged | Use backup print, have digital copy ready |

**Emergency Access:**

If guest needs camera access:
1. Tell them to open app
2. Tap the red "⚠️ Emergency Unlock" button
3. App will unlock camera immediately
4. No scan needed

#### End of Event

1. **Collect Feedback**
   - Ask guests if system worked smoothly
   - Note any issues for future weddings

2. **Reset Devices**
   - Uninstall app from borrowed phones (if any)
   - Delete app data from phones used for setup

## Advanced Configuration

### Customizing QR Code Data

You can include more info in QR codes:

```bash
# Format 1: Simple
qrcode "WEDDING-ENTRY" > entry.png

# Format 2: With venue info
qrcode "ENTRY:WEDDING:GRAND-HALL:2024" > entry.png

# Format 3: With timestamp
qrcode "ENTRY:$(date +%s)" > entry.png
```

### Batch Generate Multiple QR Codes

For large weddings with individual guest QR codes:

```bash
# Node.js script
const qrcode = require('qrcode');
const fs = require('fs');

const guests = [
  'GUEST-001', 'GUEST-002', 'GUEST-003', // ... more guests
];

guests.forEach((guest, i) => {
  qrcode.toFile(`qr-codes/guest-${i+1}.png`, guest, (err) => {
    if (err) throw err;
    console.log(`Generated QR for ${guest}`);
  });
});
```

### Database Integration

If you want to store guest data for reports:

```bash
npm install sqlite3

# Create database, insert guest info
# See SRC/services/CameraLockService.ts for integration
```

## Troubleshooting Guide

### No Guests Can Scan

**Check:**
1. QR code printed clearly? (Test: scan with regular camera app)
2. Good lighting at QR location?
3. QR code size adequate? (At least 4" x 4")
4. Phone camera lens clean?

**Fix:**
- Reprint with darker ink
- Add brighter lighting
- Replace damaged QR print
- Have guests clean phone lens

### App Crashes When Scanning

**On Android:**
```bash
# Clear app cache
adb shell pm cache-clear com.wedding.cameralock

# Or reinstall
npm run android -- --release
```

**On iOS:**
```bash
# Delete and reinstall
# Settings > General > iPhone Storage > Wedding Camera Lock > Offload/Delete > Reinstall
```

### Camera Still Locked After Exit Scan

**Manual Fix:**
1. Tell guest to open app
2. Tap red "⚠️ Emergency Unlock" button
3. Confirm unlock
4. Camera unlocked

**If that doesn't work:**
- Restart phone
- Reinstall app
- Check iOS Settings > Privacy > Camera (should grant access to app)

### QR Code Won't Scan

**Diagnostic:**
1. Try scanning with native camera app first
   - If that works → App QR scanner issue
   - If not works → QR code or lighting issue

2. Test scanning distance
   - Should work at 6-12 inches
   - Adjust angle slightly

3. Check lighting
   - Needs good lighting
   - Avoid glare on QR code
   - Try moving to different location

**Solutions:**
- Reprint QR code (may be faded)
- Move to brighter area
- Clean phone camera lens
- Use backup QR code print

## Security Best Practices

1. **QR Code Distribution**
   - Don't share QR code images digitally
   - Don't post on social media
   - Only print for physical distribution

2. **Device Access**
   - Only authorized people get app
   - Remove app after wedding
   - Don't share app files

3. **Data Privacy**
   - All data stays on devices (no cloud)
   - Delete app cache after event
   - No personal info stored

4. **Backup Plans**
   - Have 2 copies of each QR code
   - Have digital backup file
   - Have emergency unlock ready

## Tips for Smooth Operation

✅ **Do:**
- Test app on multiple phones before event
- Brief entrance staff day-of
- Use clear, printed QR codes
- Have 2-3 backup prints
- Keep QR codes protected from rain
- Use emergency unlock sparingly

❌ **Don't:**
- Share QR codes digitally with guests
- Use low-quality QR code prints
- Rely on only 1 print of QR code
- Skip lighting setup
- Use app on phones without space
- Ignore app error messages

## Contact & Support

For technical issues:
1. Check README_WEDDING_APP.md in project
2. Review this guide
3. Contact app developer

## Future Improvements

- Add attendance reporting
- Multiple QR codes per guest
- Photo metadata removal
- Guest notifications
- Admin app for real-time stats

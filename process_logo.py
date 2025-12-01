from PIL import Image, ImageDraw, ImageOps

input_path = r"C:/Users/Utku Toprak/.gemini/antigravity/brain/dbac5c0c-e3cd-4b62-be32-2f8880695b27/uploaded_image_1_1764606947178.jpg"
output_path = r"c:/eduio/public/logo.png"

try:
    img = Image.open(input_path).convert("RGBA")
    width, height = img.size

    # Create a circular mask
    mask = Image.new("L", (width, height), 0)
    draw = ImageDraw.Draw(mask)
    
    # Draw a white circle on the black mask
    # We assume the logo is centered and circular.
    # We'll make the circle slightly smaller (1-2 pixels) to avoid black edges
    draw.ellipse((2, 2, width-2, height-2), fill=255)

    # Apply the mask
    result = ImageOps.fit(img, mask.size, centering=(0.5, 0.5))
    result.putalpha(mask)

    result.save(output_path, "PNG")
    print("Successfully created transparent logo.")

except Exception as e:
    print(f"Error: {e}")

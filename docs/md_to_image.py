#!/usr/bin/env python3
import os
import markdown
import weasyprint
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import glob
import io

def markdown_to_image(md_file_path, output_dir):
    """Convert a markdown file to PNG image"""
    
    # Read markdown file
    with open(md_file_path, 'r', encoding='utf-8') as f:
        md_content = f.read()
    
    # Convert markdown to HTML
    html_content = markdown.markdown(md_content, extensions=['tables', 'fenced_code'])
    
    # Create a styled HTML document
    styled_html = f"""
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <style>
            @page {{
                size: A4;
                margin: 2cm;
            }}
            body {{
                font-family: 'DejaVu Sans', sans-serif;
                line-height: 1.6;
                background: white;
                color: #333;
                font-size: 14px;
            }}
            h1, h2, h3, h4, h5, h6 {{
                color: #2c3e50;
                margin-top: 1.5em;
                margin-bottom: 0.5em;
            }}
            h1 {{ 
                border-bottom: 2px solid #3498db; 
                padding-bottom: 10px; 
                font-size: 24px;
            }}
            h2 {{ 
                border-bottom: 1px solid #bdc3c7; 
                padding-bottom: 5px; 
                font-size: 20px;
            }}
            h3 {{ font-size: 18px; }}
            code {{
                background: #f8f9fa;
                padding: 2px 4px;
                border-radius: 3px;
                font-family: 'DejaVu Sans Mono', monospace;
                font-size: 12px;
            }}
            pre {{
                background: #f8f9fa;
                padding: 15px;
                border-radius: 5px;
                overflow-x: auto;
                border-left: 4px solid #3498db;
                white-space: pre-wrap;
            }}
            table {{
                border-collapse: collapse;
                width: 100%;
                margin: 15px 0;
            }}
            th, td {{
                border: 1px solid #ddd;
                padding: 8px;
                text-align: left;
                font-size: 12px;
            }}
            th {{
                background-color: #f2f2f2;
                font-weight: bold;
            }}
            blockquote {{
                border-left: 4px solid #3498db;
                margin: 15px 0;
                padding-left: 15px;
                color: #7f8c8d;
            }}
            ul, ol {{
                padding-left: 25px;
            }}
            li {{
                margin-bottom: 5px;
            }}
        </style>
    </head>
    <body>
        {html_content}
    </body>
    </html>
    """
    
    # Create output filename
    base_name = Path(md_file_path).stem
    pdf_file = f"{output_dir}/{base_name}.pdf"
    png_file = f"{output_dir}/{base_name}.png"
    
    try:
        # Convert HTML to PDF using weasyprint
        weasyprint.HTML(string=styled_html).write_pdf(pdf_file)
        print(f"Created PDF: {pdf_file}")
        
        # Convert PDF to PNG using external tool
        import subprocess
        result = subprocess.run([
            'pdftoppm', '-png', '-singlefile', '-r', '150', 
            pdf_file, f"{output_dir}/{base_name}"
        ], capture_output=True, text=True)
        
        if result.returncode == 0:
            print(f"Converted: {md_file_path} -> {png_file}")
        else:
            print(f"Warning: Could not convert PDF to PNG for {md_file_path}")
            print(f"PDF created: {pdf_file}")
            
    except Exception as e:
        print(f"Error processing {md_file_path}: {e}")

def main():
    # Get all markdown files in docs directory
    docs_dir = "docs"
    output_dir = "docs_images"
    
    # Create output directory if it doesn't exist
    os.makedirs(output_dir, exist_ok=True)
    
    # Find all markdown files
    md_files = glob.glob(f"{docs_dir}/**/*.md", recursive=True)
    
    print(f"Found {len(md_files)} markdown files to convert:")
    for md_file in md_files:
        print(f"  - {md_file}")
    
    print(f"\nConverting to PDFs and images in {output_dir}/...")
    
    # Convert each file
    for md_file in md_files:
        try:
            markdown_to_image(md_file, output_dir)
        except Exception as e:
            print(f"Error converting {md_file}: {e}")
    
    print(f"\nConversion complete! Files saved in {output_dir}/")

if __name__ == "__main__":
    main()
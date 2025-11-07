"""
Simple script to create a sample resume PDF for testing
Requires: pip install reportlab
"""

try:
    from reportlab.lib.pagesizes import letter
    from reportlab.pdfgen import canvas
    from reportlab.lib.units import inch
except ImportError:
    print("Please install reportlab: pip install reportlab")
    exit(1)

def create_sample_resume():
    filename = "sample_resume.pdf"
    c = canvas.Canvas(filename, pagesize=letter)
    width, height = letter
    
    # Title
    c.setFont("Helvetica-Bold", 24)
    c.drawString(1*inch, height - 1*inch, "JOHN DOE")
    
    # Contact Info
    c.setFont("Helvetica", 10)
    c.drawString(1*inch, height - 1.3*inch, "Email: john.doe@email.com | Phone: (555) 123-4567")
    c.drawString(1*inch, height - 1.5*inch, "LinkedIn: linkedin.com/in/johndoe | GitHub: github.com/johndoe")
    
    # Summary
    c.setFont("Helvetica-Bold", 14)
    c.drawString(1*inch, height - 2*inch, "PROFESSIONAL SUMMARY")
    c.setFont("Helvetica", 10)
    text = "Experienced Full Stack Developer with 5+ years of expertise in React, Node.js, and Python."
    c.drawString(1*inch, height - 2.3*inch, text)
    text2 = "Proven track record of building scalable web applications and leading development teams."
    c.drawString(1*inch, height - 2.5*inch, text2)
    
    # Skills
    c.setFont("Helvetica-Bold", 14)
    c.drawString(1*inch, height - 3*inch, "TECHNICAL SKILLS")
    c.setFont("Helvetica", 10)
    c.drawString(1*inch, height - 3.3*inch, "• Languages: JavaScript, Python, TypeScript, Java")
    c.drawString(1*inch, height - 3.5*inch, "• Frontend: React, Vue.js, HTML5, CSS3, TailwindCSS")
    c.drawString(1*inch, height - 3.7*inch, "• Backend: Node.js, Express, Flask, Django")
    c.drawString(1*inch, height - 3.9*inch, "• Database: MongoDB, PostgreSQL, MySQL, Redis")
    c.drawString(1*inch, height - 4.1*inch, "• DevOps: Docker, Kubernetes, AWS, CI/CD")
    
    # Experience
    c.setFont("Helvetica-Bold", 14)
    c.drawString(1*inch, height - 4.6*inch, "WORK EXPERIENCE")
    
    c.setFont("Helvetica-Bold", 11)
    c.drawString(1*inch, height - 4.9*inch, "Senior Full Stack Developer | Tech Corp Inc.")
    c.setFont("Helvetica-Oblique", 9)
    c.drawString(1*inch, height - 5.1*inch, "January 2021 - Present")
    c.setFont("Helvetica", 10)
    c.drawString(1*inch, height - 5.4*inch, "• Led development of microservices architecture serving 1M+ users")
    c.drawString(1*inch, height - 5.6*inch, "• Implemented CI/CD pipelines reducing deployment time by 60%")
    c.drawString(1*inch, height - 5.8*inch, "• Mentored junior developers and conducted code reviews")
    
    c.setFont("Helvetica-Bold", 11)
    c.drawString(1*inch, height - 6.3*inch, "Full Stack Developer | StartUp Solutions")
    c.setFont("Helvetica-Oblique", 9)
    c.drawString(1*inch, height - 6.5*inch, "June 2019 - December 2020")
    c.setFont("Helvetica", 10)
    c.drawString(1*inch, height - 6.8*inch, "• Built responsive web applications using React and Node.js")
    c.drawString(1*inch, height - 7.0*inch, "• Integrated third-party APIs and payment gateways")
    c.drawString(1*inch, height - 7.2*inch, "• Optimized application performance improving load time by 40%")
    
    # Education
    c.setFont("Helvetica-Bold", 14)
    c.drawString(1*inch, height - 7.7*inch, "EDUCATION")
    c.setFont("Helvetica-Bold", 11)
    c.drawString(1*inch, height - 8.0*inch, "Bachelor of Science in Computer Science")
    c.setFont("Helvetica", 10)
    c.drawString(1*inch, height - 8.2*inch, "University of Technology | Graduated: 2019 | GPA: 3.8/4.0")
    
    # Certifications
    c.setFont("Helvetica-Bold", 14)
    c.drawString(1*inch, height - 8.7*inch, "CERTIFICATIONS")
    c.setFont("Helvetica", 10)
    c.drawString(1*inch, height - 9.0*inch, "• AWS Certified Solutions Architect")
    c.drawString(1*inch, height - 9.2*inch, "• MongoDB Certified Developer")
    
    c.save()
    print(f"✅ Sample resume created: {filename}")
    print("You can use this file to test the resume upload feature!")

if __name__ == "__main__":
    create_sample_resume()

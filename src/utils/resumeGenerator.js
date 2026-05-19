import jsPDF from 'jspdf'

export const generateResumePDF = () => {
  const doc = new jsPDF()
  const pageWidth = doc.internal.pageSize.width
  const pageHeight = doc.internal.pageSize.height
  const margin = 20
  let yPosition = margin

  // Helper function to add text with word wrapping
  const addText = (text, x, y, maxWidth, fontSize = 10, fontStyle = 'normal') => {
    doc.setFontSize(fontSize)
    doc.setFont('helvetica', fontStyle)
    const lines = doc.splitTextToSize(text, maxWidth)
    doc.text(lines, x, y)
    return y + (lines.length * fontSize * 0.4)
  }

  // Header
  doc.setFillColor(0, 180, 204) // DigitalCraft brand color
  doc.rect(0, 0, pageWidth, 40, 'F')
  
  doc.setTextColor(255, 255, 255)
  yPosition = addText('DIGITALCRAFT INNOVATIONS MW', margin, 25, pageWidth - 2 * margin, 20, 'bold')
  yPosition = addText('Company Profile & Services', margin, yPosition + 5, pageWidth - 2 * margin, 12)

  // Reset text color
  doc.setTextColor(0, 0, 0)
  yPosition = 60

  // Contact Information
  doc.setFillColor(245, 245, 245)
  doc.rect(margin, yPosition - 5, pageWidth - 2 * margin, 25, 'F')
  
  yPosition = addText('Contact Information', margin + 5, yPosition + 5, pageWidth - 2 * margin, 12, 'bold')
  yPosition = addText('Email: info@digitalcraftmw.com', margin + 5, yPosition + 3, pageWidth - 2 * margin, 10)
  yPosition = addText('Location: Blantyre, Malawi', margin + 5, yPosition + 3, pageWidth - 2 * margin, 10)
  yPosition = addText('Website: digitalcraftmw.com', margin + 5, yPosition + 3, pageWidth - 2 * margin, 10)

  yPosition += 15

  // Professional Summary
  yPosition = addText('ABOUT US', margin, yPosition, pageWidth - 2 * margin, 14, 'bold')
  yPosition += 5
  const summary = 'DigitalCraft Innovations MW is a full-service creative agency based in Blantyre, Malawi. We specialize in building brands, websites, mobile applications, and digital experiences that drive real business growth. Our team combines expertise in design, development, and strategy to deliver innovative solutions for businesses of all sizes.'
  yPosition = addText(summary, margin, yPosition, pageWidth - 2 * margin, 10)
  yPosition += 10

  // Our Services
  yPosition = addText('OUR SERVICES', margin, yPosition, pageWidth - 2 * margin, 14, 'bold')
  yPosition += 5
  
  const services = [
    'Web Development: React, PHP, Node.js, e-commerce, CMS platforms',
    'Brand Identity: Logo design, color palettes, brand guidelines',
    'Mobile Apps: Flutter, React Native, cross-platform development',
    'Digital Marketing: SEO, social media strategy, content creation',
    'ICT Consulting: System audits, IT support, cloud infrastructure',
    'Custom Software: Business automation, tailored solutions'
  ]
  
  services.forEach(service => {
    yPosition = addText(`• ${service}`, margin + 5, yPosition, pageWidth - 2 * margin - 10, 10)
    yPosition += 2
  })
  yPosition += 10

  // Experience
  yPosition = addText('RECENT PROJECTS', margin, yPosition, pageWidth - 2 * margin, 14, 'bold')
  yPosition += 5

  // Project entries
  const experiences = [
    {
      title: 'E-Commerce Platform Development',
      company: 'Client Project',
      period: '2024',
      responsibilities: [
        'Built responsive e-commerce platform using React and PHP backend',
        'Implemented secure payment gateway integration',
        'Designed and optimized MySQL database for high performance',
        'Deployed on cloud infrastructure with automated testing'
      ]
    },
    {
      title: 'Brand Identity & Website Redesign',
      company: 'Corporate Client',
      period: '2024',
      responsibilities: [
        'Created complete brand identity including logo and style guide',
        'Designed modern, responsive website interface',
        'Developed CMS for easy content management',
        'Implemented SEO optimization and performance enhancements'
      ]
    }
  ]

  experiences.forEach(exp => {
    if (yPosition > pageHeight - 60) {
      doc.addPage()
      yPosition = margin
    }
    
    yPosition = addText(`${exp.title} - ${exp.company}`, margin, yPosition, pageWidth - 2 * margin, 12, 'bold')
    yPosition = addText(exp.period, margin, yPosition + 2, pageWidth - 2 * margin, 10, 'italic')
    yPosition += 5
    
    exp.responsibilities.forEach(resp => {
      yPosition = addText(`• ${resp}`, margin + 5, yPosition, pageWidth - 2 * margin - 10, 10)
      yPosition += 2
    })
    yPosition += 8
  })

  // Technologies Used
  if (yPosition > pageHeight - 40) {
    doc.addPage()
    yPosition = margin
  }
  
  yPosition = addText('TECHNOLOGY STACK', margin, yPosition, pageWidth - 2 * margin, 14, 'bold')
  yPosition += 5
  yPosition = addText('Frontend Technologies: React, JavaScript, HTML5, CSS3, Responsive Design', margin, yPosition, pageWidth - 2 * margin, 10)
  yPosition += 3
  yPosition = addText('Backend Technologies: PHP, Node.js, RESTful APIs, Database Design', margin, yPosition, pageWidth - 2 * margin, 10)
  yPosition += 3
  yPosition = addText('Cloud & DevOps: AWS, Digital Ocean, Vercel, Docker, CI/CD', margin, yPosition, pageWidth - 2 * margin, 10)

  // Footer
  doc.setFontSize(8)
  doc.setTextColor(128, 128, 128)
  doc.text('Generated from DigitalCraft Innovations MW - https://digitalcraftmw.com', 
           pageWidth / 2, pageHeight - 10, { align: 'center' })

  // Save the PDF
  doc.save('DigitalCraft_Company_Profile.pdf')
}

export const generateCoverLetter = (jobTitle = 'Software Developer', companyName = 'Your Company') => {
  const doc = new jsPDF()
  const pageWidth = doc.internal.pageSize.width
  const margin = 20
  let yPosition = margin

  // Helper function
  const addText = (text, x, y, maxWidth, fontSize = 10, fontStyle = 'normal') => {
    doc.setFontSize(fontSize)
    doc.setFont('helvetica', fontStyle)
    const lines = doc.splitTextToSize(text, maxWidth)
    doc.text(lines, x, y)
    return y + (lines.length * fontSize * 0.4)
  }

  // Header
  yPosition = addText('DIGITALCRAFT INNOVATIONS MW', margin, yPosition, pageWidth - 2 * margin, 16, 'bold')
  yPosition = addText('Creative Digital Agency – Full-Service Solutions', margin, yPosition + 3, pageWidth - 2 * margin, 12)
  yPosition = addText('info@digitalcraftmw.com | Blantyre, Malawi | digitalcraftmw.com', margin, yPosition + 5, pageWidth - 2 * margin, 10)
  
  yPosition += 20

  // Date
  const today = new Date().toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  })
  yPosition = addText(today, margin, yPosition, pageWidth - 2 * margin, 10)
  yPosition += 15

  // Recipient
  yPosition = addText(`Project Inquiry Proposal`, margin, yPosition, pageWidth - 2 * margin, 10)
  yPosition = addText(companyName, margin, yPosition + 3, pageWidth - 2 * margin, 10)
  yPosition += 15

  // Subject
  yPosition = addText(`Re: ${jobTitle} – Project Proposal`, margin, yPosition, pageWidth - 2 * margin, 12, 'bold')
  yPosition += 15

  // Body
  const paragraphs = [
    'Dear Project Lead,',
    
    `Thank you for your interest in DigitalCraft Innovations MW for your ${jobTitle} project. We are delighted to propose our comprehensive services tailored to meet ${companyName}'s unique digital transformation needs.`,
    
    'DigitalCraft Innovations is a full-service creative agency specializing in web development, brand identity design, mobile applications, and digital marketing solutions. Our team brings together experienced developers, designers, and strategists dedicated to delivering exceptional results that drive business growth.',
    
    'With expertise in React, PHP, Node.js, Flutter, and cloud technologies, we have successfully delivered solutions for diverse industries. Our commitment to quality, innovation, and client satisfaction sets us apart. We pride ourselves on transparent communication, timely delivery, and ongoing support.',
    
    `We would be thrilled to discuss how our services can accelerate ${companyName}'s digital objectives. Our team is ready to provide a detailed proposal outlining deliverables, timeline, and investment for your ${jobTitle} project.`,
    
    'Please feel free to contact us to schedule a consultation at your convenience.',
    
    'Best regards,',
    'DigitalCraft Innovations MW Team'
  ]

  paragraphs.forEach(paragraph => {
    if (paragraph === 'Dear Project Lead,' || paragraph === 'Best regards,' || paragraph === 'DigitalCraft Innovations MW Team') {
      yPosition = addText(paragraph, margin, yPosition, pageWidth - 2 * margin, 10, paragraph === 'DigitalCraft Innovations MW Team' ? 'bold' : 'normal')
    } else {
      yPosition = addText(paragraph, margin, yPosition, pageWidth - 2 * margin, 10)
    }
    yPosition += paragraph === 'Best regards,' ? 15 : 8
  })

  doc.save(`DigitalCraft_Proposal_${jobTitle.replace(/\s+/g, '_')}.pdf`)
}
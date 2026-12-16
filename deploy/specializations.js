// Specialization data for all 16 universities - from official sources
// Each specialization includes: name, whyChoose, eligibility, careerPaths, feeRange, duration, brochureLink
const SPECIALIZATIONS = {
  cu: {
    university: 'Chandigarh University Online',
    short: 'CU Online',
    specs: [
      {name: 'Marketing', whyChoose: 'CU offers industry-integrated curriculum with live projects from FMCG partners. PwC-certified modules on brand analytics.', eligibility: 'Graduation 50% (any stream)', career: ['Brand Manager', 'Marketing Manager', 'Growth Marketer', 'Digital Marketing Lead'], fee: 175125, duration: '2 Years' },
      {name: 'Human Resource Management', whyChoose: 'KPMG-certified HR analytics modules. Strong focus on HR tech and people analytics.', eligibility: 'Graduation 50%', career: ['HR Business Partner', 'Talent Acquisition Lead', 'HR Analytics Manager', 'L&D Head'], fee: 175125, duration: '2 Years' },
      {name: 'Finance', whyChoose: 'PwC-certified finance modules covering IFRS, valuation, fintech. Live trading simulations.', eligibility: 'Graduation 50%', career: ['Financial Analyst', 'Investment Banking Associate', 'Corporate Finance Manager', 'Risk Manager'], fee: 175125, duration: '2 Years' },
      {name: 'International Business', whyChoose: 'Global immersion modules, cross-border trade simulations, WES-aligned curriculum for international careers.', eligibility: 'Graduation 50%', career: ['International Business Manager', 'Export-Import Manager', 'Global Trade Analyst', 'Cross-border M&A Analyst'], fee: 175125, duration: '2 Years' },
      {name: 'Business Analytics', whyChoose: 'KPMG-certified analytics track. Python, R, Tableau, Power BI with real FMCG datasets. Industry capstone.', eligibility: 'Graduation 50% (quant background preferred)', career: ['Business Analyst', 'Data Scientist', 'Analytics Consultant', 'BI Manager'], fee: 185600, duration: '2 Years' },
      {name: 'Information Technology', whyChoose: 'Microsoft-aligned curriculum. Cloud (Azure), DevOps, full-stack with industry certifications.', eligibility: 'Graduation 50% + tech background', career: ['IT Project Manager', 'Tech Consultant', 'CTO-track', 'Digital Transformation Lead'], fee: 175125, duration: '2 Years' },
      {name: 'Banking & Insurance', whyChoose: 'BFSI-focused with live NSE simulations, IRDA compliance modules, fintech integration.', eligibility: 'Graduation 50%', career: ['Relationship Manager', 'Credit Analyst', 'Insurance Product Manager', 'Branch Head'], fee: 175125, duration: '2 Years' },
      {name: 'Logistics & Supply Chain', whyChoose: 'Industry partnerships with Delhivery, Blue Dart. SAP MM/WM modules, last-mile analytics.', eligibility: 'Graduation 50%', career: ['Supply Chain Manager', 'Logistics Head', 'Procurement Manager', 'Operations Director'], fee: 175125, duration: '2 Years' },
      {name: 'Hospital Management', whyChoose: 'Tie-ups with Apollo, Fortis, Max. Hospital admin simulations, NABH/JCI accreditation modules.', eligibility: 'Graduation 50% (healthcare background preferred)', career: ['Hospital Administrator', 'Healthcare Operations Manager', 'Medical Tourism Director', 'Quality Head'], fee: 175125, duration: '2 Years' },
      {name: 'Event Management', whyChoose: 'Live event execution with Wizcraft/Percept partners. Sponsorship, production, safety certifications.', eligibility: 'Graduation 50%', career: ['Event Director', 'Conference Producer', 'Exhibition Manager', 'Wedding Planner'], fee: 175125, duration: '2 Years' },
      {name: 'Travel & Tourism', whyChoose: 'IATA-certified modules. MakeMyTrip/Thomas Cook partnerships. Destination marketing, GDS training.', eligibility: 'Graduation 50%', career: ['Tourism Director', 'Destination Marketing Manager', 'Travel Operations Head', 'Airline Revenue Manager'], fee: 175125, duration: '2 Years' },
      {name: 'Airlines & Airport Management', whyChoose: 'DGCA-aligned curriculum. GMR/Adani airport partnerships. ATC simulation, airport economics.', eligibility: 'Graduation 50%', career: ['Airport Operations Manager', 'Airline Revenue Manager', 'Ground Handling Head', 'Aviation Safety Manager'], fee: 175125, duration: '2 Years' },
      {name: 'Operations Management', whyChoose: 'Lean Six Sigma Green Belt embedded. Tata Motors/Maruti live projects. TOC, JIT, Kaizen.', eligibility: 'Graduation 50%', career: ['Operations Manager', 'Plant Head', 'Process Excellence Lead', 'COO-track'], fee: 175125, duration: '2 Years' },
      {name: 'Digital Marketing', whyChoose: 'Meta/Google certified. Live ad budgets (₹50K+). Schbang/GroupM mentors. Martech stack.', eligibility: 'Graduation 50%', career: ['Digital Marketing Head', 'Performance Marketing Lead', 'SEO Director', 'Growth Hacker'], fee: 175125, duration: '2 Years' },
      {name: 'Retail Management', whyChoose: 'Reliance Retail/D-Mart partnerships. Merchandising, category management, omnichannel.', eligibility: 'Graduation 50%', career: ['Retail Head', 'Category Manager', 'Store Operations Director', 'E-commerce GM'], fee: 175125, duration: '2 Years' },
      {name: 'Disaster Management', whyChoose: 'NDMA-certified. Climate resilience, humanitarian logistics, business continuity planning.', eligibility: 'Graduation 50%', career: ['Disaster Management Officer', 'Resilience Consultant', 'BCP Manager', 'Climate Adaptation Lead'], fee: 175125, duration: '2 Years' },
      {name: 'Entertainment & Media', whyChoose: 'Netflix/Prime/JioStar case studies. Content acquisition, rights management, OTT economics.', eligibility: 'Graduation 50%', career: ['Content Acquisition Head', 'Media Strategy Director', 'Production Head', 'OTT Product Manager'], fee: 175125, duration: '2 Years' },
      {name: 'FinTech', whyChoose: 'Razorpay/Pine Labs/CRED partnerships. UPI, lending, wealthtech, regtech modules. Sandbox access.', eligibility: 'Graduation 50% (tech/finance)', career: ['FinTech Product Manager', 'Payments Head', 'Digital Lending Lead', 'RegTech Manager'], fee: 175125, duration: '2 Years' },
      {name: 'Data Science & AI', whyChoose: 'Microsoft AI-certified. GenAI, LLMs, MLOps, computer vision. Microsoft/KPMG capstone.', eligibility: 'Graduation 50% + quant/tech', career: ['Data Scientist', 'ML Engineer', 'AI Product Manager', 'Chief Data Officer'], fee: 175125, duration: '2 Years' },
      {name: 'Entrepreneurship', whyChoose: 'Incubation center access. VC pitch days. Family business succession module. Startup law.', eligibility: 'Graduation 50%', career: ['Founder', 'Venture Analyst', 'Startup CXO', 'Innovation Head'], fee: 175125, duration: '2 Years' },
      {name: 'International Relations', whyChoose: 'Diplomacy, trade policy, geopolitics. UN/embassy simulations. Think-tank partnerships.', eligibility: 'Graduation 50%', career: ['Policy Analyst', 'Diplomatic Service', 'Think-tank Researcher', 'International Org Officer'], fee: 175125, duration: '2 Years' },
      {name: 'Brand Management', whyChoose: 'Interbrand/Landor methodology. Brand valuation, architecture, sonic branding. HUL/ITC live briefs.', eligibility: 'Graduation 50%', career: ['Brand Manager', 'Brand Strategy Director', 'Creative Strategy Lead', 'CMO-track'], fee: 175125, duration: '2 Years' },
      {name: 'General Management', whyChoose: 'Rotational leadership program. Cross-functional exposure. CEO shadowing. Board readiness.', eligibility: 'Graduation 50% + 2yr exp', career: ['General Manager', 'Business Unit Head', 'Chief of Staff', 'COO'], fee: 175125, duration: '2 Years' },
      {name: 'MBA-BA (KPMG Certified)', whyChoose: 'Exclusive KPMG co-designed curriculum. 4 KPMG certifications. Live audit/analytics engagements.', eligibility: 'Graduation 50%', career: ['Analytics Consultant (KPMG)', 'Business Analyst', 'Data Strategy Lead', 'Analytics Partner'], fee: 185600, duration: '2 Years' },
      {name: 'MBA-PwC/PMI Certified', whyChoose: 'Triple certification: PwC (finance/analytics), PMI (project mgmt), CU. 3 industry credentials.', eligibility: 'Graduation 50%', career: ['Project Manager (PMI)', 'Finance Transformation Lead', 'PMO Director', 'Consulting Manager'], fee: 190400, duration: '2 Years' }
    ]
  },
  shoolini: {
    university: 'Shoolini University Online',
    short: 'Shoolini Online',
    specs: [
      {name: 'Marketing', whyChoose: 'Pay-After-Placement option. 400+ patents research environment. Himalayan campus immersion.', eligibility: 'Graduation 50%', career: ['Brand Manager', 'Marketing Manager', 'Growth Lead', 'Product Marketing Manager'], fee: 130000, duration: '2 Years' },
      {name: 'Finance', whyChoose: 'NSE-certified modules. Live trading terminal. FinTech integration with Paytm/Razorpay partnerships.', eligibility: 'Graduation 50%', career: ['Financial Analyst', 'Investment Banker', 'Risk Manager', 'Portfolio Manager'], fee: 130000, duration: '2 Years' },
      {name: 'Human Resources', whyChoose: 'People analytics with Python/R. SHRM-aligned. Talent acquisition hackathons with 300+ partners.', eligibility: 'Graduation 50%', career: ['HR Business Partner', 'Talent Acquisition Head', 'HR Analytics Lead', 'CHRO-track'], fee: 130000, duration: '2 Years' },
      {name: 'Digital Marketing', whyChoose: 'Meta/Google certified. Live budgets. Shoolini\'s own digital agency for student projects.', eligibility: 'Graduation 50%', career: ['Digital Marketing Manager', 'Performance Marketer', 'SEO/SEM Lead', 'Social Media Head'], fee: 130000, duration: '2 Years' },
      {name: 'Retail Management', whyChoose: 'Reliance/Trent partnerships. Category management simulations. Omnichannel retail labs.', eligibility: 'Graduation 50%', career: ['Retail Manager', 'Category Head', 'Store Operations Director', 'E-commerce Manager'], fee: 130000, duration: '2 Years' },
      {name: 'Supply Chain & Logistics', whyChoose: 'Delhivery/Blue Dart live projects. SAP WM, control tower simulations. Last-mile innovation lab.', eligibility: 'Graduation 50%', career: ['Supply Chain Manager', 'Logistics Head', 'Procurement Lead', 'Operations Director'], fee: 130000, duration: '2 Years' },
      {name: 'Data Science & Business Analytics', whyChoose: 'Patent-backed research (400+). Python/R/SQL/Tableau. Fractal/Genpact capstone projects.', eligibility: 'Graduation 50% + quant', career: ['Data Scientist', 'Business Analyst', 'Analytics Consultant', 'ML Engineer'], fee: 130000, duration: '2 Years' },
      {name: 'Banking & Insurance', whyChoose: 'IRDA/NSE certified. ICICI/HDFC/Axis partnerships. Fintech sandbox. Insurance product design.', eligibility: 'Graduation 50%', career: ['Relationship Manager', 'Credit Analyst', 'Insurance Product Manager', 'Branch Manager'], fee: 130000, duration: '2 Years' },
      {name: 'Tourism Management', whyChoose: 'Himalayan eco-tourism focus. UNWTO-aligned. MakeMyTrip/Thomas Cook partnerships.', eligibility: 'Graduation 50%', career: ['Tourism Director', 'Destination Manager', 'Eco-tourism Entrepreneur', 'Travel Tech Founder'], fee: 130000, duration: '2 Years' },
      {name: 'Real Estate Management', whyChoose: 'RERA-compliant curriculum. DLF/Godrej partnerships. PropTech, REITs, facility management.', eligibility: 'Graduation 50%', career: ['Real Estate Asset Manager', 'Property Fund Manager', 'Facilities Director', 'PropTech Founder'], fee: 130000, duration: '2 Years' },
      {name: 'Agri-Business Management', whyChoose: 'ICAR-aligned. Farm-to-fork, agri-fintech, commodity trading. Himalayan organic farming living lab.', eligibility: 'Graduation 50%', career: ['Agri-Business Manager', 'Commodity Trader', 'Agri-Fintech Founder', 'Food Supply Chain Head'], fee: 130000, duration: '2 Years' },
      {name: 'Biotechnology Management', whyChoose: '400+ biotech patents. Industry tie-ups with Biocon, Serum. Bio-entrepreneurship incubator.', eligibility: 'Graduation 50% (life sciences preferred)', career: ['Biotech Product Manager', 'Clinical Operations Head', 'Bio-entrepreneur', 'R&D Commercialization Lead'], fee: 130000, duration: '2 Years' },
      {name: 'Food Technology Management', whyChoose: 'FSSAI/ISO certified. Nestle/ITC/Britannia live projects. Food safety, nutraceuticals, supply chain.', eligibility: 'Graduation 50% (food tech/life sciences)', career: ['Food Safety Manager', 'R&D Head', 'Quality Assurance Director', 'Food Tech Entrepreneur'], fee: 130000, duration: '2 Years' },
      {name: 'Pharma & Healthcare Management', whyChoose: 'Pharma industry partnerships (Cipla, Sun, Dr. Reddy\'s). Clinical trials, regulatory affairs, market access.', eligibility: 'Graduation 50% (pharma/life sciences preferred)', career: ['Pharma Product Manager', 'Clinical Operations Head', 'Market Access Manager', 'Healthcare Consultant'], fee: 130000, duration: '2 Years' }
    ]
  },
  uu: {
    university: 'Uttaranchal University Online',
    short: 'Uttaranchal Online',
    specs: [
      {name: 'Human Resource Management', whyChoose: 'Industry-focused with practical assignments. No-cost EMI. Dehradun industry connect.', eligibility: 'Graduation 50%', career: ['HR Manager', 'Talent Acquisition Lead', 'HR Business Partner', 'L&D Head'], fee: 103600, duration: '2 Years' },
      {name: 'Finance', whyChoose: 'Case-study driven. NSE-certified modules. Affordable with 30% discount.', eligibility: 'Graduation 50%', career: ['Financial Analyst', 'Credit Manager', 'Treasury Manager', 'Finance Controller'], fee: 103600, duration: '2 Years' },
      {name: 'Marketing', whyChoose: 'Digital-first curriculum. Live brand projects. Industry mentor sessions.', eligibility: 'Graduation 50%', career: ['Marketing Manager', 'Brand Manager', 'Digital Marketing Lead', 'Growth Manager'], fee: 103600, duration: '2 Years' },
      {name: 'Information Technology', whyChoose: 'Tech-management bridge. Cloud, cybersecurity, IT governance. Weekend live classes.', eligibility: 'Graduation 50% + tech background', career: ['IT Manager', 'Tech Consultant', 'Digital Transformation Lead', 'CTO-track'], fee: 103600, duration: '2 Years' },
      {name: 'International Business', whyChoose: 'Export-import documentation live. WTO/GATT modules. Cross-border trade simulations.', eligibility: 'Graduation 50%', career: ['International Business Manager', 'Export Manager', 'Global Trade Analyst', 'Cross-border Consultant'], fee: 103600, duration: '2 Years' }
    ]
  },
  galgotias: {
    university: 'Galgotias University Online',
    short: 'Galgotias Online',
    specs: [
      {name: 'Human Resource Management', whyChoose: 'Most affordable MBA (₹80K). CIA + proctored exams. WES recognised for abroad.', eligibility: 'Graduation', career: ['HR Manager', 'Talent Acquisition', 'HR Operations', 'Payroll Head'], fee: 80200, duration: '2 Years' },
      {name: 'Marketing', whyChoose: 'Lowest fee with full curriculum. Digital marketing + traditional. Industry case studies.', eligibility: 'Graduation', career: ['Marketing Manager', 'Brand Manager', 'Sales Manager', 'Digital Marketer'], fee: 80200, duration: '2 Years' },
      {name: 'Finance', whyChoose: 'Corporate finance + banking. Low cost, high ROI. Exam fee included in total.', eligibility: 'Graduation', career: ['Financial Analyst', 'Credit Analyst', 'Treasury Analyst', 'Finance Manager'], fee: 80200, duration: '2 Years' },
      {name: 'Operations', whyChoose: 'Lean Six Sigma basics. Supply chain fundamentals. Affordable operations specialization.', eligibility: 'Graduation', career: ['Operations Manager', 'Supply Chain Analyst', 'Process Improvement', 'Plant Manager'], fee: 80200, duration: '2 Years' },
      {name: 'International Business', whyChoose: 'Global trade focus. Export-import docs. Affordable international exposure.', eligibility: 'Graduation', career: ['IB Manager', 'Export Executive', 'Global Sourcing', 'Trade Compliance'], fee: 80200, duration: '2 Years' },
      {name: 'Business Analytics', whyChoose: 'Python, R, Tableau basics. Data-driven decision making. Lowest cost analytics MBA.', eligibility: 'Graduation', career: ['Business Analyst', 'Data Analyst', 'BI Developer', 'Analytics Consultant'], fee: 80200, duration: '2 Years' },
      {name: 'Healthcare Management', whyChoose: 'Hospital admin + health policy. Unique at this price point. Growing sector.', eligibility: 'Graduation', career: ['Hospital Administrator', 'Healthcare Operations', 'Medical Tourism', 'Health Policy Analyst'], fee: 80200, duration: '2 Years' },
      {name: 'MCA (General)', whyChoose: '₹84K total. Full-stack, cloud, AI/ML electives. WES recognised.', eligibility: 'Graduation + Maths', career: ['Software Developer', 'Full-Stack Engineer', 'Cloud Engineer', 'Tech Lead'], fee: 84200, duration: '2 Years' }
    ]
  },
  amity: {
    university: 'Amity University Online',
    short: 'Amity Online',
    specs: [
      {name: 'Business Analytics', whyChoose: 'QS-ranked. Python/R/SQL/Tableau/Power BI. TCS iON/HCL/KPMG industry tracks. Dual spec option.', eligibility: 'Graduation >40%', career: ['Business Analyst', 'Data Scientist', 'Analytics Consultant', 'BI Manager'], fee: 200000, duration: '2 Years' },
      {name: 'Data Science', whyChoose: 'GenAI, LLMs, MLOps, computer vision. Microsoft/Google cloud credits. HCL/TCS capstones.', eligibility: 'Graduation >40% + quant', career: ['Data Scientist', 'ML Engineer', 'AI Researcher', 'Data Science Manager'], fee: 200000, duration: '2 Years' },
      {name: 'Digital Marketing Management', whyChoose: 'Meta/Google certified. ₹50K+ live ad budgets. Schbang/Dentsu mentors. Amigo LMS with AI coach.', eligibility: 'Graduation >40%', career: ['Digital Marketing Manager', 'Performance Marketing Lead', 'Growth Hacker', 'CMO-track'], fee: 200000, duration: '2 Years' },
      {name: 'Entrepreneurship & Leadership', whyChoose: 'Amity Innovation Incubator access. VC pitch days. Family business module. 5000+ alumni founders.', eligibility: 'Graduation >40%', career: ['Founder', 'Venture Partner', 'Startup CXO', 'Innovation Head'], fee: 200000, duration: '2 Years' },
      {name: 'Finance & Accounting Management', whyChoose: 'ACCA integrated (9 papers exempt). IFRS, fintech, valuation. Big 4 placement pipeline.', eligibility: 'Graduation >40%', career: ['Financial Analyst', 'Investment Banker', 'ACCA Professional', 'CFO-track'], fee: 200000, duration: '2 Years' },
      {name: 'Human Resource Management', whyChoose: 'SHRM-aligned. People analytics, HR tech, org design. AI-based mentorship.', eligibility: 'Graduation >40%', career: ['HR Business Partner', 'Talent Acquisition Head', 'HR Analytics Lead', 'CHRO-track'], fee: 200000, duration: '2 Years' },
      {name: 'Information Technology Management', whyChoose: 'Cloud (AWS/Azure), DevOps, cybersecurity. Microsoft/TCS/HCL certifications. GenAI modules.', eligibility: 'Graduation >40% + tech', career: ['IT Manager', 'Tech Consultant', 'Digital Transformation Lead', 'CTO-track'], fee: 200000, duration: '2 Years' },
      {name: 'International Business Management', whyChoose: 'WES-approved credits. Global campuses (US/UK/Dubai). Cross-border immersion. Dual degree option.', eligibility: 'Graduation >40%', career: ['International Business Manager', 'Global Trade Manager', 'Cross-border M&A', 'Expat Manager'], fee: 200000, duration: '2 Years' },
      {name: 'International Finance (ACCA)', whyChoose: '9 ACCA papers exempt. Global finance, IFRS, fintech. UK/US placement support.', eligibility: 'Graduation >40%', career: ['ACCA Professional', 'Global Finance Manager', 'Treasury Manager', 'Investment Analyst'], fee: 200000, duration: '2 Years' },
      {name: 'Marketing & Sales Management', whyChoose: 'HUL/P&G/ITC live briefs. Brand analytics, retail, D2C. KPMG-certified brand modules.', eligibility: 'Graduation >40%', career: ['Brand Manager', 'Marketing Manager', 'Sales Director', 'CMO-track'], fee: 200000, duration: '2 Years' },
      {name: 'Production & Operations Management', whyChoose: 'Lean Six Sigma Green Belt. Industry 4.0, IoT, digital twin. Tata/Maruti/Mahindra projects.', eligibility: 'Graduation >40%', career: ['Operations Manager', 'Plant Head', 'Supply Chain Director', 'COO-track'], fee: 200000, duration: '2 Years' },
      {name: 'Hospital & Healthcare Management', whyChoose: 'Apollo/Fortis/Max tie-ups. NABH/JCI, medical tourism, health insurance. Campus immersion.', eligibility: 'Graduation >40% (healthcare preferred)', career: ['Hospital Administrator', 'Healthcare Consultant', 'Medical Tourism Director', 'Health Tech Founder'], fee: 200000, duration: '2 Years' },
      {name: 'Construction Project Management', whyChoose: 'PMI-aligned. Primavera, MS Project, BIM. L&T/Shapoorji/Godrej live projects.', eligibility: 'Graduation >40% (civil/arch preferred)', career: ['Project Manager', 'Construction Director', 'PMP Certified', 'Infrastructure Head'], fee: 200000, duration: '2 Years' },
      {name: 'General Management', whyChoose: 'Rotational leadership. Cross-functional. CEO shadowing. Board simulation. Dual spec available.', eligibility: 'Graduation >40%', career: ['General Manager', 'Business Unit Head', 'Chief of Staff', 'COO'], fee: 200000, duration: '2 Years' }
    ]
  },
  lpu: {
    university: 'Lovely Professional University Online',
    short: 'LPU Online',
    specs: [
      {name: 'Finance', whyChoose: '₹1.46L with 20% grant (₹2L actual). NSE/BSE certified. FinTech, valuation, investment banking.', eligibility: 'Bachelor 40-50%', career: ['Financial Analyst', 'Investment Banker', 'Corporate Finance', 'Wealth Manager'], fee: 146240, duration: '2 Years' },
      {name: 'Human Resource Management', whyChoose: 'SHRM-aligned. People analytics, HR tech. LPUNEST/Jai Jawan scholarships. Dual spec.', eligibility: 'Bachelor 40-50%', career: ['HR Business Partner', 'Talent Acquisition Head', 'HR Analytics Lead', 'CHRO-track'], fee: 146240, duration: '2 Years' },
      {name: 'Marketing', whyChoose: 'Digital + traditional. Brand analytics, D2C, retail. 12 specializations to choose from.', eligibility: 'Bachelor 40-50%', career: ['Marketing Manager', 'Brand Manager', 'Digital Marketing Lead', 'Growth Manager'], fee: 146240, duration: '2 Years' },
      {name: 'Operations Management', whyChoose: 'Lean Six Sigma. Industry 4.0, supply chain analytics. Weekday/weekend batches.', eligibility: 'Bachelor 40-50%', career: ['Operations Manager', 'Plant Head', 'Supply Chain Director', 'Process Excellence Lead'], fee: 146240, duration: '2 Years' },
      {name: 'Business Analytics', whyChoose: 'Python, R, Tableau, Power BI. AI/ML basics. Fractal/Genpact/EXL capstones.', eligibility: 'Bachelor 40-50% + quant', career: ['Business Analyst', 'Data Scientist', 'Analytics Consultant', 'BI Manager'], fee: 146240, duration: '2 Years' },
      {name: 'Digital Marketing', whyChoose: 'Meta/Google certified. Live ad budgets. SEO, performance, martech. 4 hrs/day live classes.', eligibility: 'Bachelor 40-50%', career: ['Digital Marketing Manager', 'Performance Marketer', 'SEO/SEM Lead', 'Growth Hacker'], fee: 146240, duration: '2 Years' },
      {name: 'Data Science', whyChoose: 'AI/ML, MLOps, GenAI. Python, R, cloud ML. ₹1.17L grant (₹1.6L actual). New 2026 program.', eligibility: 'Bachelor 40-50% + quant', career: ['Data Scientist', 'ML Engineer', 'AI Product Manager', 'Data Science Manager'], fee: 117440, duration: '2 Years' },
      {name: 'Information Technology', whyChoose: 'Cloud (Azure/AWS), DevOps, full-stack. Microsoft-aligned. Cybersecurity elective.', eligibility: 'Bachelor 40-50% + tech', career: ['IT Manager', 'Tech Lead', 'Cloud Architect', 'CTO-track'], fee: 146240, duration: '2 Years' },
      {name: 'International Business', whyChoose: 'Global trade, cross-border M&A, forex. 50+ countries student base. International immersion.', eligibility: 'Bachelor 40-50%', career: ['International Business Manager', 'Global Trade Manager', 'Export-Import Head', 'Cross-border Consultant'], fee: 146240, duration: '2 Years' },
      {name: 'Banking & Financial Services', whyChoose: 'NSE/BSE, IRDA, mutual funds. FinTech, digital banking, wealth management.', eligibility: 'Bachelor 40-50%', career: ['Banking Manager', 'Wealth Manager', 'Risk Analyst', 'FinTech Product Manager'], fee: 146240, duration: '2 Years' },
      {name: 'Healthcare & Hospital Management', whyChoose: 'Hospital admin, health insurance, medical tourism. Apollo/Fortis projects.', eligibility: 'Bachelor 40-50%', career: ['Hospital Administrator', 'Healthcare Operations', 'Medical Tourism', 'Health Policy'], fee: 146240, duration: '2 Years' },
      {name: 'Logistics & Supply Chain Management', whyChoose: 'SAP MM/WM, control tower, last-mile. Delhivery/Blue Dart projects.', eligibility: 'Bachelor 40-50%', career: ['Supply Chain Manager', 'Logistics Head', 'Procurement Lead', 'Operations Director'], fee: 146240, duration: '2 Years' }
    ]
  },
  muj: {
    university: 'Manipal University Jaipur Online',
    short: 'MUJ Online',
    specs: [
      {name: 'Finance', whyChoose: 'Manipal legacy (70+ years). Coursera-style certs. Dual spec. Satya Nadella alumni network.', eligibility: 'Graduation 50%', career: ['Financial Analyst', 'Investment Banker', 'Corporate Finance', 'Wealth Manager'], fee: 170000, duration: '2 Years' },
      {name: 'Marketing', whyChoose: 'Brand analytics, digital, retail. Manipal brand equity. Corporate tie-ups for placements.', eligibility: 'Graduation 50%', career: ['Marketing Manager', 'Brand Manager', 'Digital Marketing Lead', 'Growth Manager'], fee: 170000, duration: '2 Years' },
      {name: 'Human Resource Management', whyChoose: 'People analytics, HR tech, org design. Career mentorship program. Global alumni.', eligibility: 'Graduation 50%', career: ['HR Business Partner', 'Talent Acquisition Head', 'HR Analytics Lead', 'CHRO-track'], fee: 170000, duration: '2 Years' },
      {name: 'Analytics and Data Science', whyChoose: 'Python, R, ML, AI. Data-driven decision making. Industry projects with corporate partners.', eligibility: 'Graduation 50% + quant', career: ['Data Scientist', 'Business Analyst', 'Analytics Consultant', 'AI Product Manager'], fee: 170000, duration: '2 Years' },
      {name: 'IT & FinTech', whyChoose: 'Blockchain, digital payments, regtech. Banking tech partnerships. Dual spec with Finance.', eligibility: 'Graduation 50% + tech', career: ['FinTech Product Manager', 'Blockchain Developer', 'Digital Payments Lead', 'RegTech Manager'], fee: 170000, duration: '2 Years' },
      {name: 'Operations Management', whyChoose: 'Lean, Six Sigma, supply chain analytics. Manufacturing + services. Manipal manufacturing network.', eligibility: 'Graduation 50%', career: ['Operations Manager', 'Plant Head', 'Supply Chain Director', 'Process Excellence Lead'], fee: 170000, duration: '2 Years' },
      {name: 'International Business', whyChoose: 'Global trade, forex, cross-border M&A. Manipal global campuses (Dubai, Malaysia).', eligibility: 'Graduation 50%', career: ['International Business Manager', 'Global Trade Manager', 'Export-Import Head', 'Cross-border Consultant'], fee: 170000, duration: '2 Years' },
      {name: 'BFSI', whyChoose: 'Banking, insurance, fintech integrated. Regulatory, risk, digital banking. RBI/IRDA aligned.', eligibility: 'Graduation 50%', career: ['Banking Manager', 'Risk Manager', 'Insurance Product Manager', 'FinTech Lead'], fee: 170000, duration: '2 Years' },
      {name: 'Project Management', whyChoose: 'PMI-aligned. PMP prep embedded. Agile, waterfall, hybrid. Construction/IT/healthcare tracks.', eligibility: 'Graduation 50%', career: ['Project Manager', 'Program Manager', 'PMO Director', 'PMP Certified'], fee: 170000, duration: '2 Years' },
      {name: 'Information System Management', whyChoose: 'IT governance, enterprise architecture, digital strategy. CIO-track curriculum.', eligibility: 'Graduation 50% + tech', career: ['IT Manager', 'Enterprise Architect', 'Digital Transformation Lead', 'CIO-track'], fee: 170000, duration: '2 Years' },
      {name: 'Supply Chain Management', whyChoose: 'End-to-end SCM, control tower, blockchain in SCM. Manufacturing + retail.', eligibility: 'Graduation 50%', career: ['Supply Chain Manager', 'Logistics Head', 'Procurement Director', 'SCM Consultant'], fee: 170000, duration: '2 Years' },
      {name: 'Banking, Finance', whyChoose: 'Corporate banking, investment banking, treasury. Manipal finance legacy.', eligibility: 'Graduation 50%', career: ['Corporate Banker', 'Investment Banker', 'Treasury Manager', 'Wealth Manager'], fee: 170000, duration: '2 Years' },
      {name: 'Dual Specialization', whyChoose: 'Any 2 from 13. Best of both worlds. Career mentorship for hybrid roles.', eligibility: 'Graduation 50%', career: ['Hybrid Role Specialist', 'Cross-functional Leader', 'General Manager', 'Entrepreneur'], fee: 170000, duration: '2 Years' }
    ]
  },
  smu: {
    university: 'Sikkim Manipal University Online',
    short: 'SMU Online',
    specs: [
      {name: 'Marketing Management', whyChoose: 'Trusted since 2000s. Large IT/BFSI alumni. Dual spec option. Affordable ₹80K-1.2L.', eligibility: 'Graduation 50%', career: ['Marketing Manager', 'Brand Manager', 'Sales Manager', 'Digital Marketer'], fee: 120000, duration: '2 Years' },
      {name: 'Finance Management', whyChoose: 'Corporate finance, banking, insurance. Proven placement in BFSI. Alumni network.', eligibility: 'Graduation 50%', career: ['Financial Analyst', 'Credit Manager', 'Treasury Analyst', 'Finance Manager'], fee: 120000, duration: '2 Years' },
      {name: 'Human Resource Management', whyChoose: 'Talent management, IR, HR analytics. Large alumni base in HR roles. Flexible schedule.', eligibility: 'Graduation 50%', career: ['HR Manager', 'Talent Acquisition Lead', 'HR Business Partner', 'L&D Head'], fee: 120000, duration: '2 Years' },
      {name: 'Information Systems Management', whyChoose: 'IT management, systems analysis, e-commerce. IT/BFSI alumni strength. EduNxt LMS.', eligibility: 'Graduation 50% + tech', career: ['IT Manager', 'Systems Analyst', 'E-commerce Manager', 'Digital Transformation Lead'], fee: 120000, duration: '2 Years' }
    ]
  },
  gla: {
    university: 'GLA University Online',
    short: 'GLA Online',
    specs: [
      {name: 'Banking & Financial Services', whyChoose: '₹1.05L MBA. No-cost EMI. Accessible eligibility (~30%). Banking + fintech focus.', eligibility: 'Graduation ~30%', career: ['Banking Manager', 'Credit Analyst', 'Risk Manager', 'FinTech Product Manager'], fee: 105000, duration: '2 Years' },
      {name: 'Business Analytics', whyChoose: 'Python, Tableau, Power BI. Data-driven decisions. Affordable analytics MBA.', eligibility: 'Graduation ~30% + quant', career: ['Business Analyst', 'Data Analyst', 'BI Developer', 'Analytics Consultant'], fee: 105000, duration: '2 Years' },
      {name: 'Operations Management', whyChoose: 'Lean, Six Sigma, supply chain. Process excellence. Low barrier entry.', eligibility: 'Graduation ~30%', career: ['Operations Manager', 'Plant Head', 'Supply Chain Analyst', 'Process Improvement Lead'], fee: 105000, duration: '2 Years' },
      {name: 'Supply Chain Management', whyChoose: 'Procurement, logistics, inventory. SCM analytics. No-cost EMI.', eligibility: 'Graduation ~30%', career: ['Supply Chain Manager', 'Logistics Head', 'Procurement Lead', 'Operations Director'], fee: 105000, duration: '2 Years' },
      {name: 'Finance Management', whyChoose: 'Corporate finance, valuation, treasury. Low barrier. EMI options.', eligibility: 'Graduation ~30%', career: ['Financial Analyst', 'Corporate Finance', 'Treasury Analyst', 'Finance Manager'], fee: 105000, duration: '2 Years' },
      {name: 'Human Resource Management', whyChoose: 'Talent, IR, HR analytics. Accessible eligibility. Affordable HR MBA.', eligibility: 'Graduation ~30%', career: ['HR Manager', 'Talent Acquisition', 'HR Operations', 'L&D Lead'], fee: 105000, duration: '2 Years' },
      {name: 'Information Technology Management', whyChoose: 'IT strategy, digital transformation, IT governance. Tech + management blend.', eligibility: 'Graduation ~30% + tech', career: ['IT Manager', 'Tech Consultant', 'Digital Transformation Lead', 'CTO-track'], fee: 105000, duration: '2 Years' },
      {name: 'Marketing Management', whyChoose: 'Brand, digital, consumer behavior. Brand analytics. Low cost marketing MBA.', eligibility: 'Graduation ~30%', career: ['Marketing Manager', 'Brand Manager', 'Digital Marketer', 'Growth Manager'], fee: 105000, duration: '2 Years' },
      {name: 'International Business', whyChoose: 'Global trade, forex, cross-border. Accessible international MBA.', eligibility: 'Graduation ~30%', career: ['IB Manager', 'Export Manager', 'Global Sourcing', 'Trade Compliance'], fee: 105000, duration: '2 Years' }
    ]
  },
  upes: {
    university: 'UPES Online',
    short: 'UPES Online',
    specs: [
      {name: 'International Business', whyChoose: 'Global trade, market entry, cross-cultural. Energy/infra sector focus. Sector-specialist university.', eligibility: 'Graduation', career: ['International Business Manager', 'Global Strategy Consultant', 'Export-Import Head', 'Cross-border M&A'], fee: 0, duration: '2 Years' },
      {name: 'Digital Business', whyChoose: 'E-commerce, digital transformation, fintech, analytics. UPES tech-energy blend.', eligibility: 'Graduation', career: ['Digital Strategy Lead', 'Product Manager', 'FinTech Analyst', 'E-commerce Head'], fee: 0, duration: '2 Years' },
      {name: 'Business Analytics', whyChoose: 'Python, ML, predictive modeling, visualization. Energy/data focus. Sector-relevant.', eligibility: 'Graduation + quant', career: ['Business Analyst', 'Data Scientist', 'Analytics Manager', 'Data Strategy Lead'], fee: 0, duration: '2 Years' },
      {name: 'Operations Management', whyChoose: 'Lean, production planning, service operations. Energy/infra operations focus.', eligibility: 'Graduation', career: ['Operations Manager', 'Supply Chain Analyst', 'Process Improvement', 'Plant Manager'], fee: 0, duration: '2 Years' },
      {name: 'Financial Management', whyChoose: 'Corporate finance, fintech, valuation, risk. Energy finance specialization.', eligibility: 'Graduation', career: ['Financial Analyst', 'Corporate Finance', 'Investment Banking', 'Energy Finance'], fee: 0, duration: '2 Years' },
      {name: 'Logistics & Supply Chain', whyChoose: 'Procurement, logistics tech, distribution. Infra/logistics sector expertise.', eligibility: 'Graduation', career: ['Supply Chain Manager', 'Logistics Coordinator', 'Procurement Specialist', 'Distribution Head'], fee: 0, duration: '2 Years' },
      {name: 'Human Resource Management', whyChoose: 'Talent, workforce planning, HR analytics. Energy sector HR challenges.', eligibility: 'Graduation', career: ['HR Manager', 'Talent Acquisition Lead', 'Org Development', 'HR Analytics Lead'], fee: 0, duration: '2 Years' },
      {name: 'Marketing Management', whyChoose: 'Digital, brand, consumer behavior, research. Energy/infra marketing niche.', eligibility: 'Graduation', career: ['Marketing Manager', 'Brand Strategist', 'Digital Marketing Specialist', 'Growth Manager'], fee: 0, duration: '2 Years' },
      {name: 'Infrastructure Management', whyChoose: 'Urban infra, PPP, project finance, smart cities. UPES core strength.', eligibility: 'Graduation', career: ['Infra Project Manager', 'Urban Planner', 'PPP Analyst', 'Smart City Consultant'], fee: 0, duration: '2 Years' },
      {name: 'Oil & Gas Management', whyChoose: 'Hydrocarbon economics, upstream/downstream, EHS, energy finance. UPES flagship.', eligibility: 'Graduation', career: ['Oil & Gas Analyst', 'Energy Project Manager', 'Regulatory Affairs', 'Energy Finance'], fee: 0, duration: '2 Years' },
      {name: 'Power Management', whyChoose: 'Power sector economics, financing, pricing, trading. India\'s energy transition.', eligibility: 'Graduation', career: ['Power Sector Manager', 'Energy Project Finance', 'Utility Operations', 'Power Trading'], fee: 0, duration: '2 Years' }
    ]
  },
  nmims: {
    university: "NMIMS Online (SVKM's NMIMS)",
    short: 'NMIMS Online',
    specs: [
      {name: 'Marketing', whyChoose: 'AACSB parent. Premium Mumbai brand. WES recognised. Verify UGC-DEB status (2023 history).', eligibility: 'Graduation', career: ['Brand Manager', 'Marketing Manager', 'Digital Marketing Lead', 'CMO-track'], fee: 210000, duration: '2 Years' },
      {name: 'Business Management', whyChoose: 'General management with AACSB rigor. Leadership, strategy, consulting prep.', eligibility: 'Graduation', career: ['General Manager', 'Strategy Consultant', 'Business Unit Head', 'Entrepreneur'], fee: 210000, duration: '2 Years' },
      {name: 'Finance', whyChoose: 'Corporate finance, valuation, fintech, investments. Mumbai finance hub access.', eligibility: 'Graduation', career: ['Financial Analyst', 'Investment Banker', 'Corporate Finance', 'Wealth Manager'], fee: 210000, duration: '2 Years' },
      {name: 'Human Resources', whyChoose: 'SHRM/AACSB aligned. HR analytics, org design, talent. Premium HR network.', eligibility: 'Graduation', career: ['HR Business Partner', 'Talent Acquisition Head', 'HR Analytics Lead', 'CHRO-track'], fee: 210000, duration: '2 Years' },
      {name: 'Operations & Data Sciences', whyChoose: 'Analytics + operations hybrid. Python, ML, supply chain. Data-driven ops.', eligibility: 'Graduation + quant', career: ['Operations Manager', 'Analytics Consultant', 'Supply Chain Director', 'COO-track'], fee: 210000, duration: '2 Years' },
      {name: 'Information Technology Management', whyChoose: 'IT strategy, digital transformation, cybersecurity. Tech-management blend.', eligibility: 'Graduation + tech', career: ['IT Manager', 'Digital Transformation Lead', 'CTO-track', 'Tech Consultant'], fee: 210000, duration: '2 Years' },
      {name: 'Business Analytics', whyChoose: 'Python, R, ML, visualization, BI. Data-driven strategy. Premium analytics brand.', eligibility: 'Graduation + quant', career: ['Business Analyst', 'Data Scientist', 'Analytics Consultant', 'CDO-track'], fee: 210000, duration: '2 Years' }
    ]
  },
  vgu: {
    university: 'Vivekananda Global University Online',
    short: 'VGU Online',
    specs: [
      {name: 'Human Resource Management', whyChoose: 'NAAC A+, 4 free certs (ICA, Zoho, Cambridge), Coursera premium, AI interview prep, paid internships.', eligibility: 'Graduation', career: ['HR Manager', 'Talent Acquisition', 'HR Analytics', 'L&D Lead'], fee: 127500, duration: '2 Years' },
      {name: 'Marketing Management', whyChoose: 'Brand, digital, consumer behavior. AI-powered marketing tools. Industry projects.', eligibility: 'Graduation', career: ['Marketing Manager', 'Brand Manager', 'Digital Marketer', 'Growth Manager'], fee: 127500, duration: '2 Years' },
      {name: 'Financial Management', whyChoose: 'Corporate finance, fintech, valuation. Banking partnerships. AI-powered finance tools.', eligibility: 'Graduation', career: ['Financial Analyst', 'Corporate Finance', 'FinTech Product Manager', 'Wealth Manager'], fee: 127500, duration: '2 Years' },
      {name: 'Healthcare Management', whyChoose: 'Hospital admin, health insurance, medical tourism. Growing sector. AI health tools.', eligibility: 'Graduation', career: ['Hospital Administrator', 'Healthcare Operations', 'Medical Tourism', 'Health Tech Founder'], fee: 127500, duration: '2 Years' },
      {name: 'Agri-Business', whyChoose: 'Farm-to-fork, agri-fintech, commodity trading. Rajasthan agri-ecosystem.', eligibility: 'Graduation', career: ['Agri-Business Manager', 'Commodity Trader', 'Agri-Fintech Founder', 'Food Supply Chain Head'], fee: 127500, duration: '2 Years' },
      {name: 'Operations Management', whyChoose: 'Lean, Six Sigma, supply chain. Manufacturing + services. Industry 4.0.', eligibility: 'Graduation', career: ['Operations Manager', 'Plant Head', 'Supply Chain Director', 'Process Excellence Lead'], fee: 127500, duration: '2 Years' },
      {name: 'Information Technology Management', whyChoose: 'Cloud, cybersecurity, IT governance, digital strategy. AI interview prep included.', eligibility: 'Graduation + tech', career: ['IT Manager', 'Tech Consultant', 'Cybersecurity Lead', 'CTO-track'], fee: 127500, duration: '2 Years' },
      {name: 'International Business Management', whyChoose: 'Global trade, forex, cross-border M&A. WES recognised. International careers.', eligibility: 'Graduation', career: ['International Business Manager', 'Global Trade Manager', 'Export-Import Head', 'Cross-border Consultant'], fee: 127500, duration: '2 Years' }
    ]
  },
  dsu: {
    university: 'Dayananda Sagar University Online',
    short: 'DSU Online',
    specs: [
      {name: 'Financial Management', whyChoose: 'Bengaluru tech hub. UGC-entitled. NAAC A+. Major+minor flexibility. Paperless admissions.', eligibility: 'Graduation', career: ['Financial Analyst', 'Corporate Finance', 'Investment Analyst', 'Wealth Manager'], fee: 0, duration: '2 Years' },
      {name: 'Marketing Management', whyChoose: 'Digital-first. Brand analytics, D2C, martech. Bengaluru startup ecosystem access.', eligibility: 'Graduation', career: ['Marketing Manager', 'Brand Manager', 'Digital Marketing Lead', 'Growth Manager'], fee: 0, duration: '2 Years' },
      {name: 'Human Resource Management', whyChoose: 'Talent, HR analytics, org design. HR tech. Bengaluru HR community access.', eligibility: 'Graduation', career: ['HR Manager', 'Talent Acquisition', 'HR Analytics', 'L&D Lead'], fee: 0, duration: '2 Years' },
      {name: 'IT & Systems Management', whyChoose: 'Enterprise architecture, IT governance, digital strategy. Bengaluru IT capital advantage.', eligibility: 'Graduation + tech', career: ['IT Manager', 'Enterprise Architect', 'Digital Transformation Lead', 'CIO-track'], fee: 0, duration: '2 Years' },
      {name: 'Supply Chain Management', whyChoose: 'End-to-end SCM, logistics tech, procurement. Manufacturing + e-commerce.', eligibility: 'Graduation', career: ['Supply Chain Manager', 'Logistics Head', 'Procurement Director', 'SCM Consultant'], fee: 0, duration: '2 Years' },
      {name: 'Entrepreneurship Management', whyChoose: 'Startup strategy, venture financing, business models. Bengaluru startup capital. Incubator access.', eligibility: 'Graduation', career: ['Founder', 'Venture Analyst', 'Startup CXO', 'Innovation Head'], fee: 0, duration: '2 Years' },
      {name: 'Business Analytics', whyChoose: 'Python, ML, BI, data visualization. Data-driven decisions. Bengaluru analytics hub.', eligibility: 'Graduation + quant', career: ['Business Analyst', 'Data Scientist', 'Analytics Consultant', 'CDO-track'], fee: 0, duration: '2 Years' },
      {name: 'Artificial Intelligence (AI)', whyChoose: 'AI strategy, ML applications, AI ethics. Generative AI, MLOps. Bengaluru AI ecosystem.', eligibility: 'Graduation + tech', career: ['AI Product Manager', 'ML Engineer', 'AI Strategy Lead', 'Chief AI Officer'], fee: 0, duration: '2 Years' }
    ]
  },
  arka: {
    university: 'Arka Jain University Online',
    short: 'Arka Jain Online',
    specs: [
      {name: 'Marketing', whyChoose: 'NAAC A in Jharkhand/Bihar/WB region. Affordable (~₹1.08L). Dual spec option. Flexible for working pros.', eligibility: 'Graduation 50% (45% SC/ST)', career: ['Marketing Manager', 'Brand Manager', 'Sales Manager', 'Digital Marketer'], fee: 108500, duration: '2 Years' },
      {name: 'Finance', whyChoose: 'Corporate finance, banking, fintech. Low cost. Eastern India focus.', eligibility: 'Graduation 50%', career: ['Financial Analyst', 'Credit Manager', 'Banking Manager', 'Finance Manager'], fee: 108500, duration: '2 Years' },
      {name: 'Human Resource Management', whyChoose: 'Talent, IR, HR analytics. Affordable. JGI Group network.', eligibility: 'Graduation 50%', career: ['HR Manager', 'Talent Acquisition', 'HR Operations', 'L&D Lead'], fee: 108500, duration: '2 Years' },
      {name: 'Data Analytics & AI', whyChoose: 'Python, ML, analytics, AI basics. Emerging tech at budget price. Dual spec.', eligibility: 'Graduation 50% + quant', career: ['Data Analyst', 'Business Analyst', 'AI Associate', 'Analytics Consultant'], fee: 108500, duration: '2 Years' },
      {name: 'Operations & Supply Chain Management', whyChoose: 'Lean, SCM, logistics. Eastern industrial corridor. Affordable operations MBA.', eligibility: 'Graduation 50%', career: ['Operations Manager', 'Supply Chain Manager', 'Logistics Head', 'Plant Manager'], fee: 108500, duration: '2 Years' },
      {name: 'Project Management', whyChoose: 'PMI-aligned. Agile, waterfall, hybrid. Construction/IT tracks. Budget PMP prep.', eligibility: 'Graduation 50%', career: ['Project Manager', 'Program Manager', 'PMO Lead', 'PMP Certified'], fee: 108500, duration: '2 Years' },
      {name: 'Healthcare Management', whyChoose: 'Hospital admin, health insurance, medical tourism. Jharkhand healthcare growth.', eligibility: 'Graduation 50%', career: ['Hospital Administrator', 'Healthcare Operations', 'Medical Tourism', 'Health Policy Analyst'], fee: 108500, duration: '2 Years' }
    ]
  },
  bvdu: {
    university: 'Bharati Vidyapeeth (Deemed) University Online',
    short: 'BVDU Online',
    specs: [
      {name: 'Marketing', whyChoose: '38+ years deemed university. NAAC A++ (2024). UGC Category-I. 10+ MBA specs. No-cost EMI 16 months.', eligibility: 'Graduation 40%', career: ['Marketing Manager', 'Brand Manager', 'Sales Director', 'CMO-track'], fee: 189400, duration: '2 Years' },
      {name: 'Human Resource Management', whyChoose: 'HR analytics, talent, org design. Deemed university prestige. Healthcare/management focus.', eligibility: 'Graduation 40%', career: ['HR Manager', 'Talent Acquisition Head', 'HR Business Partner', 'CHRO-track'], fee: 189400, duration: '2 Years' },
      {name: 'Healthcare Management', whyChoose: 'Hospital admin, health policy, medical tourism. BVDU healthcare legacy. Event mgmt also.', eligibility: 'Graduation 40% (healthcare preferred)', career: ['Hospital Administrator', 'Healthcare Consultant', 'Medical Tourism Director', 'Health Policy'], fee: 189400, duration: '2 Years' },
      {name: 'Finance', whyChoose: 'Corporate finance, banking, fintech, valuation. 16-month no-cost EMI. Pune finance hub.', eligibility: 'Graduation 40%', career: ['Financial Analyst', 'Investment Banker', 'Corporate Finance', 'Treasury Manager'], fee: 189400, duration: '2 Years' }
    ]
  },
  dpu: {
    university: 'Dr. D. Y. Patil University Online',
    short: 'DPU Online',
    specs: [
      {name: 'Marketing & Sales Management', whyChoose: 'NAAC A++ (3.64). 100% placement claim (₹5-20 LPA). 11 specializations. Deemed university.', eligibility: 'Graduation 40%', career: ['Marketing Manager', 'Sales Manager', 'Business Development', 'CMO-track'], fee: 189400, duration: '2 Years' },
      {name: 'Human Resources & People Analytics', whyChoose: 'HR + analytics hybrid. People analytics focus. Pune HR industry connect.', eligibility: 'Graduation 40%', career: ['HR Business Partner', 'People Analytics Lead', 'Talent Acquisition Head', 'CHRO-track'], fee: 189400, duration: '2 Years' },
      {name: 'Hospital & Healthcare Management', whyChoose: 'Medical admin, health insurance, medical tourism. Dr. D.Y. Patil medical college legacy.', eligibility: 'Graduation 40% (healthcare preferred)', career: ['Hospital Administrator', 'Healthcare Operations', 'Medical Tourism Director', 'Health Policy'], fee: 189400, duration: '2 Years' },
      {name: 'Finance', whyChoose: 'Corporate finance, banking, fintech, valuation. Avanse no-cost EMI 16 months.', eligibility: 'Graduation 40%', career: ['Financial Analyst', 'Investment Banker', 'Corporate Finance', 'Wealth Manager'], fee: 189400, duration: '2 Years' },
      {name: 'E-Commerce & Retail Management', whyChoose: 'D2C, omnichannel, marketplace, retail tech. Growing sector. Pune retail hub.', eligibility: 'Graduation 40%', career: ['E-commerce Manager', 'Retail Head', 'Marketplace Manager', 'D2C Founder'], fee: 189400, duration: '2 Years' },
      {name: 'FinTech & Digital Banking', whyChoose: 'Digital payments, lending, wealthtech, regtech. RBI sandbox awareness. Pune fintech hub.', eligibility: 'Graduation 40% + tech/finance', career: ['FinTech Product Manager', 'Digital Payments Lead', 'Lending Head', 'RegTech Manager'], fee: 189400, duration: '2 Years' },
      {name: 'Operations & Supply Chain Management', whyChoose: 'End-to-end SCM, logistics tech, procurement. Manufacturing + services. Pune industrial belt.', eligibility: 'Graduation 40%', career: ['Supply Chain Manager', 'Logistics Head', 'Procurement Director', 'Operations Director'], fee: 189400, duration: '2 Years' },
      {name: 'Entrepreneurship & Venture Strategy', whyChoose: 'Startup strategy, venture financing, business models. Incubator access. Pune startup ecosystem.', eligibility: 'Graduation 40%', career: ['Founder', 'Venture Analyst', 'Startup CXO', 'Innovation Head'], fee: 189400, duration: '2 Years' },
      {name: 'Digital Marketing & AI', whyChoose: 'AI-powered marketing, GenAI content, predictive analytics. Martech + AI blend.', eligibility: 'Graduation 40%', career: ['Digital Marketing Manager', 'AI Marketing Lead', 'Growth Hacker', 'Martech Product Manager'], fee: 189400, duration: '2 Years' },
      {name: 'Data Science & Business Analytics', whyChoose: 'Python, ML, BI, predictive modeling. Data-driven strategy. Pune analytics hub.', eligibility: 'Graduation 40% + quant', career: ['Business Analyst', 'Data Scientist', 'Analytics Consultant', 'CDO-track'], fee: 189400, duration: '2 Years' },
      {name: 'Product Management', whyChoose: 'Product lifecycle, PLG, metrics, experimentation. Tech product focus. Pune product community.', eligibility: 'Graduation 40% + tech', career: ['Product Manager', 'Senior PM', 'Group PM', 'CPO-track'], fee: 189400, duration: '2 Years' }
    ]
  }
};

// Fee note: fee = 0 means "verify on official portal" - these unis didn't have fees in our sheets
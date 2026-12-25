// Update the text and links here when your resume changes.
export const portfolio = {
  name: 'Sk Nayaz Ahmed',
  intro: 'I’m an engineering student in Hyderabad building MERN and React Native apps while working on GenAI workflows with LangChain and RAG.',
  availability: 'Open to internships in software development and AI engineering.',
  location: 'Hyderabad, India',
  aboutHeading: 'Ideas into working apps',
  about: [
    "I'm Nayaz, an Information Technology student at VNR VJIET, Hyderabad. I like knowing how every part of an app works, from the screen you tap to the data behind it.",
    'Building a real-time chat app gave me a strong grip on MERN. At VJStartups, I built React Native screens and integrated REST APIs for FinIQ. I also led the four-person CampusGig team to a top-five finish at ACM Webathon 4.0.',
    "I enjoy competitive programming, and I'm now learning LangChain, RAG, AI agents and LLMs."
  ],
  heroPhoto: { src: '/images/hero.jpg', alt: 'Sample photo of a laptop and notebook in a study space', caption: 'Sample photo' },
  aboutPhoto: { src: '/images/about.jpg', alt: 'Sample photo of a library study space', caption: 'Sample photo' },
  degree: 'B.Tech in Information Technology',
  college: 'VNR Vignana Jyothi Institute of Engineering & Technology',
  years: '2024–2028',
  cgpa: '9.3 / 10',
  github: 'https://github.com/sk-nayaz',
  linkedin: 'https://www.linkedin.com/in/sk-nayaz03/',
  resume: '/resume.pdf',
  projects: [
    {
      name: 'Real-Time MERN Chat App',
      date: 'Dec 2026',
      featured: true,
      summary: 'A one-to-one chat app built with React, Node.js, Express 5, MongoDB Atlas, and Socket.io.',
      description: 'It supports cookie-based JWT sessions, live online presence, Cloudinary image sharing, and 32 switchable themes. The frontend and API run as one service on Render.',
      stack: ['React', 'Node.js', 'Express 5', 'MongoDB Atlas', 'Socket.io', 'Cloudinary'],
      url: 'https://github.com/sk-nayaz/MERN-CHAT-APPLICATION',
      sourceNote: 'GitHub currently returns a 404 to public visitors.',
      engineering: [
        'Updated the Express 5 catch-all route so React pages load on refresh in production.',
        'Registered Socket.io listeners before connecting and broadcast presence changes on connect and disconnect.',
        'Used same-origin API and WebSocket endpoints so one Render service can serve the React build, API, and chat connections.'
      ]
    },
    {
      name: 'FinIQ', date: 'Feb 2026',
      summary: 'At VJStartups, I built responsive React Native screens and integrated REST APIs in a three-person team.',
      description: 'We tested the product with 30+ target users and used their feedback to improve usability.',
      stack: ['React Native', 'REST APIs']
    },
    {
      name: 'PitchForge AI', date: 'Sep 2026',
      summary: 'A pitch deck generator that asks follow-up questions before turning an idea into a structured deck.',
      description: 'I integrated the Gemini API and pay-per-request access through Algorand x402.',
      stack: ['React', 'Node.js', 'Gemini API', 'Algorand'],
      url: 'https://github.com/sk-nayaz/PitchForgeAI-using-blockchain'
    },
    {
      name: 'CampusGig', date: 'Feb 2026',
      summary: 'A marketplace where VNRVJIET students can post and claim campus gigs.',
      description: 'I led a four-person team building the app for mobile and web. We placed in the top five at ACM Webathon 4.0.',
      stack: ['React Native', 'Expo', 'Supabase'],
      url: 'https://github.com/sk-nayaz/Campus-gig-app'
    },
    {
      name: 'Jharkhand Tourism', date: 'SIH 2025',
      summary: 'A hackathon prototype for exploring eco-tourism and cultural destinations in Jharkhand.',
      description: 'I helped build the React prototype for the college internal round. It includes map navigation, itinerary planning, and visitor feedback.',
      stack: ['React'],
      url: 'https://github.com/sk-nayaz/SIH2025-Prototype',
      demo: 'https://sih-2025-prototype-sand.vercel.app'
    }
  ],
  learning: ['LangChain', 'RAG', 'AI Agents', 'LLMs'],
  // Add each favorite as { text: '...', author: '...' }.
  quotes: [
    { text: 'The unexamined life is not worth living.', author: 'Socrates' },
    { text: 'While we are postponing, life speeds by.', author: 'Seneca' },
    { text: 'Waste no more time arguing about what a good man should be. Be one.', author: 'Marcus Aurelius' }
  ],
  skills: [
    ['Languages', 'Java, C++, Python, JavaScript, SQL'],
    ['Web & mobile', 'React, React Native, Expo, HTML, CSS, Node.js, Express, Socket.io'],
    ['Data & tools', 'MongoDB, PostgreSQL, MySQL, Supabase, Git, AWS, Microsoft Fabric, Power BI'],
    ['Foundations', 'Data structures, algorithms, complexity analysis, object-oriented design']
  ],
  profiles: [
    ['LeetCode', 'sknayaz', 'https://leetcode.com/u/sknayaz/'],
    ['CodeChef', 'nayazahmed', 'https://www.codechef.com/users/nayazahmed'],
    ['Codeforces', 'sknayaz55', 'https://codeforces.com/profile/sknayaz55']
  ],
  experience: [
    ['Innovation Intern', 'VJStartups · Feb 2026', 'Built React Native screens and integrated REST APIs for FinIQ.'],
    [
      'Coding Team Volunteer',
      'ACM VNRVJIET · Aug 2026–present',
      'I wrote and tested problems for Winter Coding Contest 6.0, which drew more than 2,000 students from across India. I also wrote and tested problems for Teserract. At Synapse, I gave first-year students a talk on data structures, algorithms, and competitive programming. Through this work, I developed my team management and public speaking skills.'
    ]
  ],
  results: [['Class 12', '96.4%'], ['Class 10', '590/600']],
  achievements: [['Science Olympiad', 'Gold medal, Class 10'], ['AP EAMCET', '14k rank'], ['TG EAMCET', '6k rank']],
  competitions: [
    ['Webathon 4.0', 'Top 5 · ACM VNRVJIET', 'Built CampusGig, a web and mobile marketplace for small campus tasks, with a four-person team.'],
    ['Replicon', 'Runner-up · ACM VNRVJIET', 'Worked in a pair to recreate a given web design using HTML and CSS.'],
    ['Smart India Hackathon 2025', 'Top 50 · College internal round', 'Built a React prototype for tourism in Jharkhand, with map navigation, itinerary planning, and visitor feedback.'],
    ['Microsoft Fabric Hackathon 2026', 'Participant · Microsoft Hyderabad', 'Used Fabric Ontology to connect accounts, devices, and transactions for fraud-ring analysis.'],
    ['BLOCKHACK 2026', 'Participant', 'Worked with Algorand and implemented x402 as part of the team’s submission.'],
    ['KLH Innovation and Project Building Programme', 'Participant · KLH Bachupally', 'Worked with my team to turn an idea into a working prototype with AI features.']
  ],
  certifications: [
    ['Claude 101', 'Anthropic · Aug 2026'],
    ['Deloitte Data Analytics Job Simulation', 'Forage · Mar 2026'],
    ['Programming in Java', 'NPTEL · IIT Kharagpur · 87% · Nov 2025'],
    ['Responsive Web Design', 'freeCodeCamp · Oct 2025'],
    ['Introduction to Internet of Things', 'NPTEL · IIT Kharagpur · 95%, top 2%']
  ]
};

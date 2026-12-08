export const personalInfo = {
    name: "Kavitha Balaji",
    role: "Technology AI Developer",
    company: "Elite Digital Logistics",
    email: "kavithabalaji108@gmail.com",
    location: "Chennai ,Tamil Nadu, India",
    linkedin: "https://www.linkedin.com/in/kavitha-b-430423280",
    github: "https://github.com/KAVITHAB13",
    summary: "Technology AI Developer at Elite Digital Logistics building intelligent, scalable Generative AI and AWS cloud automation solutions using Amazon Bedrock, AWS Lambda, DynamoDB, and Node.js.",
    aboutParagraphs: [
        "I am currently working as a Technology AI Developer at Elite Digital Logistics, where I work on building intelligent and scalable solutions using Generative AI and cloud technologies.",
        "My work focuses on Generative AI, prompt engineering, data extraction, and developing AI-driven automation solutions. I work extensively with AWS services, including AWS Lambda, Amazon Bedrock, and Amazon DynamoDB, along with Node.js to build and integrate scalable backend services and AI workflows.",
        "I have hands-on experience in designing prompts, extracting and processing structured information from documents, integrating AI models into business workflows, and developing cloud-based solutions that improve automation and operational efficiency.",
        "I am passionate about Generative AI, cloud technologies, and full-stack development, and I enjoy building practical AI solutions that solve real-world business problems.",
    ],
};

export interface ExperienceItem {
    id: number;
    role: string;
    company: string;
    companyType?: string;
    period: string;
    location?: string;
    description: string;
    tags?: string[];
    current: boolean;
}

export const experience: ExperienceItem[] = [
    {
        id: 1,
        role: "Technology AI Developer",
        company: "Elite Digital Logistics",
        period: "May 2026 - Present",
        description: "Building intelligent and scalable AI-driven automation solutions using Generative AI and AWS cloud services. Designing prompts, extracting and processing structured information from documents, and integrating Amazon Bedrock, AWS Lambda, Amazon DynamoDB, Amazon CloudWatch, and Node.js into production business workflows.",
        tags: [
            "Generative AI",
            "Prompting",
            "Data Extraction",
            "Amazon Bedrock",
            "AWS Lambda",
            "Amazon DynamoDB",
            "CloudWatch",
            "Node.js",
        ],
        current: true,
    },
    {
        id: 2,
        role: "Full-Stack AI Developer",
        company: "DataMoo.AI",
        period: "Oct 2025 - Apr 2026",
        location: "Chennai, TN",
        description: "Architected Generative AI solutions using RAG and agentic workflows. Optimized vector database retrieval and integrated LLMs (OpenAI/Anthropic) with React/FastAPI frontends to automate complex legal and data analysis tasks.",
        tags: ["Generative AI", "RAG", "LLMs", "React", "Python", "PostgreSQL"],
        current: false,
    },
    {
        id: 3,
        role: "Data Analyst Intern",
        company: "IT Resonance",
        period: "Jul 2025 - Sept 2025",
        location: "Chennai, TN",
        description: "Learnt and explored Generative AI concepts and worked on practical implementations like LLMs and RAG.",
        current: false,
    },
    {
        id: 4,
        role: "Full-Stack Intern",
        company: "FINARI",
        period: "June 2024 - Jul 2024",
        description: "Learnt and explored mobile app development using React Native. Gained practical knowledge through hands-on development and API integration.",
        current: false,
    },
];

export const education = [
   {
    "badge": "Graduation",
    "degree": "B.E. Computer Science and Engineering",
    "college": "Misrimal Navajee Munoth Jain Engineering College",
    "period": "2021 - 2025",
    "cgpa": "8.09"
},
];

export const skills = {
    ai: [
        { name: "Generative AI", icon: "🤖" },
        { name: "Prompt Engineering", icon: "✍️" },
        { name: "Data Extraction", icon: "📄" },
        { name: "Amazon Bedrock", icon: "🪨" },
        { name: "LLMs", icon: "🧠" },
        { name: "RAG Pipelines", icon: "🔍" },
        { name: "LangChain", icon: "🦜" },
    ],
    cloud: [
        { name: "AWS Services", icon: "☁️" },
        { name: "AWS Lambda", icon: "⚡" },
        { name: "Amazon DynamoDB", icon: "🗄️" },
        { name: "Amazon CloudWatch", icon: "📊" },
    ],
    programming: [
        { name: "Node.js", icon: "🟢" },
        { name: "Python", icon: "🐍" },
        { name: "JavaScript / TypeScript", icon: "📜" },
        { name: "React.js", icon: "⚛️" },
        { name: "FastAPI", icon: "🚀" },
    ],
    frontend: [
        { name: "Tailwind CSS", icon: "🎨" },
        { name: "Bootstrap", icon: "🎨" },
    ],
    databases: [
        { name: "PostgreSQL", icon: "🐘" },
        { name: "Pinecone (Vector DB)", icon: "🌲" },
    ],
    tools: [
        { name: "Git / GitHub", icon: "🐙" },
        { name: "Docker", icon: "🐳" },
        { name: "Postman", icon: "📮" },
    ],
};

export const projects = [
    {
    "id": 1,
    "title": "Law Firm AI System",
    "description": "Built a full-stack AI application using React (TypeScript), FastAPI, and PostgreSQL that analyzes documents, extracts relevant questions, and generates intelligent responses using LLMs and RAG pipelines.",
    "category": "Generative AI",
    "categoryColor": "violet",
    "tags": ["React", "TypeScript", "FastAPI", "PostgreSQL", "LLM", "RAG"],
    "icon": "🤖",
    "highlight": true
},
    {
    "id": 2,
    "title": "RAG Agent Platform",
    "description": "An AI-powered platform that allows users to upload documents and interact with an intelligent assistant to get context-aware answers using semantic search and LLM integration.",
    "category": "Generative AI",
    "categoryColor": "violet",
    "tags": ["RAG", "LLM", "Semantic Search", "Python-Fast api"],
    "icon": "🤖",
    "highlight": true
},
{
    "id": 3,
    "title": "AI-Based Virtual HR Assessment System",
    "description": "A full-stack AI recruitment platform that automates resume screening, candidate evaluation, and proctoring using intelligent scoring and real-time analysis.",
    "category": "AI Web App - AI",
    "categoryColor": "blue",
    "tags": ["AI", "React", "Flask", "PostgreSQL"],
    "icon": "🧠",
    "highlight": true
}

    // {
    //     id: 1,
    //     title: "AI Legal Discovery System",
    //     description: "An end-to-end RAG application that analyzes legal documents to generate discovery questions and prove liability. Featuring real-time document extraction and agentic question refinement.",
    //     category: "Generative AI",
    //     categoryColor: "violet",
    //     tags: ["RAG", "FastAPI", "React", "OpenAI"],
    //     icon: "⚖️",
    //     highlight: true,
    // },
    // {
    //     id: 2,
    //     title: "Interactive PDF Analyst",
    //     description: "A secure tool for querying multiple PDFs using semantic search. Built with Pinecone for vector storage and LangChain for orchestration.",
    //     category: "LLM Orchestration",
    //     categoryColor: "cyan",
    //     tags: ["LangChain", "Pinecone", "Python", "Streamlit"],
    //     icon: "📄",
    //     highlight: false,
    // },
    // {
    //     id: 3,
    //     title: "Multi-Tenant Data Dashboard",
    //     description: "A full-stack configuration manager with secure data isolation and dynamic form generation for enterprise clients.",
    //     category: "Full-Stack",
    //     categoryColor: "green",
    //     tags: ["React", "Express", "PostgreSQL", "Tailwind"],
    //     icon: "📊",
    //     highlight: false,
    // },
];

export const certifications = [
    
    { "name": "MongoDB Certification", "issuer": "SMARTBRIDGE", "icon": "🍃", "color": "green" },
    { "name": "Python Certification", "issuer": "IBM Cloud - DIGILABS", "icon": "🐍", "color": "yellow" },
    { "name": "HTML Certification", "issuer": "IBM Cloud - DIGILABS", "icon": "🌐", "color": "blue" },
    { "name": "JavaScript Certification", "issuer": "IBM Cloud - DIGILABS", "icon": "⚡", "color": "orange" },
    { "name": "MCP Server Certification", "issuer": "Anthropic", "icon": "🤖", "color": "violet" }

];

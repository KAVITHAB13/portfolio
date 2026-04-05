export const personalInfo = {
    name: "Kavitha B",
    email: "kavithabalaji108@gmail.com",
    location: "Tamil Nadu, India",
    linkedin: "https://www.linkedin.com/in/kavitha-b-430423280",
    github: "https://github.com/KAVITHAB13",
    summary: "Dynamic Full-Stack AI Developer specializing in GenAI, RAG, and LLM orchestration. Experienced in building scalable AI applications with React and Python, transforming complex datasets into mission-critical insights.",
};

export const experience = [
    {
        id: 1,
        role: "Full-Stack AI develper",
        company: "DataMoo.AI",
        //companyType: "A Product of Finari",
        period: "Oct 2025 - Present",
        location: "Chennai, TN",
        description: "Architecting Generative AI solutions using RAG and agentic workflows. Optimized vector database retrieval  and integrated LLMs (OpenAI/Anthropic) with React/FastAPI frontends to automate complex legal and data analysis tasks.",
        tags: ["Generative AI", "RAG", "LLMs", "React", "Python", "Postgresql"],
        current: true,
    },
    {
        id: 2,
        role: "Data Analyst Intern",
        company: "IT Resonance",
        period: "Jul 2025 - Sept 2025",
        location: "Chennai, TN",
        description: "Learnt and explored Generative AI concepts and worked on practical implementations like LLMs and RAG",
        // tags: ["React", "Node.js", "Express", "PostgreSQL", "JavaScript"],
        current: false,
    },
    {
        id: 3,
        role: "Full-Stack Intern",
        company: "FINARI",
        period: "June 2024 - Jul 2024",
        description: "Learnt and explored mobile app development using React Native. Gained practical knowledge through hands-on development and API integration.",
        // tags: ["Data Analysis", "SQL", "Tableau", "Python", "Excel"],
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
        { name: "LLM ", icon: "🧠" },
        { name: "RAG Pipelines", icon: "🔍" },
        { name: "LangChain", icon: "🦜" },
        { name: "Prompt Engineering", icon: "✍️" },
    ],
    programming: [
        { name: "Python", icon: "🐍" },
        { name: "JavaScript/TypeScript", icon: "📜" },
        { name: "React.js", icon: "⚛️" },
        { name: "FastAPI", icon: "⚡" },
    ],
    frontend: [
        { name: "Tailwind CSS", icon: "🎨" },
        { name: "Bootstrap", icon: "🎨" }
        // { name: "Redux/Context API", icon: "🔄" },
    ],
    databases: [
        // { name: "MongoDB", icon: "🍃" },
        { name: "PostgreSQL", icon: "🐘" },
        { name: "Pinecone (Vector DB)", icon: "🌲" },
    ],
    tools: [
        { name: "Git/GitHub", icon: "🐙" },
        { name: "Docker", icon: "🐳" },
        { name: "Postman", icon: "🚀" },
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

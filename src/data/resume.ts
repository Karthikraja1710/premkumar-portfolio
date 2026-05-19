import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  GraduationCap, 
  Award, 
  Code2, 
  Database, 
  Brain, 
  Layers, 
  Terminal,
  Cpu
} from "lucide-react";

export const resumeData = {
  name: "Premkumar S",
  role: "AI Engineer",
  location: "Mayiladuthurai, Tamil Nadu",
  email: "premkumarsenthiltvg@gmail.com",
  phone: "+91 9944291761",
  linkedin: "linkedin.com/in/premkumar-s-585204311",
  github: "https://github.com/Premkumar-S", // Placeholder if not in resume
  summary: "Aspiring Artificial Intelligence and Data Science professional with a strong foundation in Python and SQL. Passionate about machine learning, data preprocessing, and developing AI-driven solutions for real-world challenges. Experienced in medical imaging and deep learning model implementation.",
  
  statistics: [
    { label: "Projects Completed", value: "5+" },
    { label: "Technologies", value: "10+" },
    { label: "Hackathons", value: "3+" },
    { label: "Languages", value: "2" },
  ],

  skills: [
    {
      category: "Programming",
      icon: Terminal,
      items: ["Python", "SQL", "C++", "JavaScript"]
    },
    {
      category: "AI & Machine Learning",
      icon: Brain,
      items: ["Machine Learning", "Deep Learning", "Neural Networks", "Data Preprocessing", "Computer Vision"]
    },
    {
      category: "Data Science",
      icon: Database,
      items: ["Data Analysis", "Query Writing", "Relational Databases", "Data Manipulation"]
    },
    {
      category: "Tools & Frameworks",
      icon: Layers,
      items: ["TensorFlow", "PyTorch", "Jupyter Notebook", "VS Code", "Git"]
    }
  ],

  experience: [
    {
      role: "Student Researcher / AI Intern",
      company: "University Academic Projects",
      period: "2023 - Present",
      description: "Working on various AI-based projects focusing on real-world problem solving and technical implementation.",
      achievements: [
        "Participated in multiple technical events and hackathons.",
        "Completed several mini-projects in AI and Data Science domains."
      ]
    }
  ],

  education: [
    {
      degree: "B.Tech in Artificial Intelligence and Data Science",
      institution: "Your University Name", // Replace if found or kept as placeholder
      period: "2023 - 2027",
      details: "Focused on advanced machine learning concepts, database management, and AI ethics."
    }
  ],

  projects: [
    {
      title: "AI-Based Ultrasound Nerve Detection & Segmentation",
      description: "A deep learning initiative to automate the identification and segmentation of nerves in ultrasound imagery for medical applications.",
      tech: ["Python", "Deep Learning", "Computer Vision", "OpenCV"],
      link: "#",
      category: "Healthcare AI",
      features: [
        "Developed a robust deep learning model for pixel-level segmentation.",
        "Integrated advanced image preprocessing to enhance signal-to-noise ratio in ultrasound data.",
        "Improved detection accuracy through tailored loss functions for medical imaging.",
        "Gained deep expertise in AI-based healthcare diagnostic systems."
      ]
    },
    {
      title: "Database Management & Data Analysis Mini-Project",
      description: "Designed and implemented a relational database system to handle complex data queries and manipulation tasks.",
      tech: ["SQL", "Relational Databases", "Data Analysis"],
      link: "#",
      category: "Data Engineering",
      features: [
        "Optimized query performance for large datasets.",
        "Implemented data validation and integrity constraints.",
        "Created insightful data visualizations using Python libraries."
      ]
    }
  ],

  achievements: [
    {
      title: "Hackathon Participant",
      description: "Active contributor in regional and institutional hackathons, focusing on rapid prototyping of AI solutions."
    },
    {
      title: "Mini Projects Excellence",
      description: "Successfully completed and deployed multiple small-scale data science applications."
    }
  ],

  contact: {
    availability: "Available for internships and entry-level AI roles",
    socials: [
      { name: "LinkedIn", url: "https://linkedin.com/in/premkumar-s-585204311", icon: Linkedin },
      { name: "GitHub", url: "https://github.com/Premkumar-S", icon: Github },
      { name: "Email", url: "mailto:premkumarsenthiltvg@gmail.com", icon: Mail }
    ]
  }
};

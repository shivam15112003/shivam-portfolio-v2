import type {
  EducationEntry,
  ExperienceEntry,
  FocusArea,
  HighlightCard,
  Profile,
  Project,
  Publication,
  QuickFact,
  SocialLink,
} from "../types/portfolio";

const baseUrl = import.meta.env.BASE_URL;

export const socialLinks: SocialLink[] = [
  {
    label: "Email",
    href: "mailto:sharmashivam15112003@gmail.com",
    note: "sharmashivam15112003@gmail.com",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ss1511",
    note: "linkedin.com/in/ss1511",
  },
  {
    label: "GitHub",
    href: "https://github.com/shivam15112003",
    note: "github.com/shivam15112003",
  },
];

export const profile: Profile = {
  name: "Shivam Sharma",
  headline:
    "AI and robotics engineer building perception, prompt-to-action, and automation systems.",
  location: "Tempe, Arizona, United States",
  degree: "M.S. Robotics and Autonomous Systems (AI)",
  school: "Arizona State University",
  shortBio:
    "I build systems that connect computer vision, robotics, and LLM-assisted workflows. My recent work spans agentic robot control, autonomous analytics pipelines, and AI-first automation projects that stay grounded in deployable engineering.",
  resumeUrl: `${baseUrl}docs/Shivam_Sharma_Master_Resume_AI_Robotics_Autonomous_Systems_resume.html`,
  socialLinks,
};

export const heroHighlights: string[] = [
  "Arizona State University",
  "Expected May 2027",
  "AI + Robotics profile",
];

export const quickFacts: QuickFact[] = [
  {
    label: "Current degree",
    value: "M.S. in Robotics and Autonomous Systems (AI)",
  },
  {
    label: "Current focus",
    value: "Prompt-to-action robotics and perception systems",
  },
  {
    label: "Core stack",
    value: "Python, ROS2, OpenCV, PyTorch, TensorFlow",
  },
];

export const aboutCards: HighlightCard[] = [
  {
    title: "What I build",
    description:
      "Shivam's work sits at the intersection of robotics, machine learning, and practical automation, with projects that move from perception to decision-making to execution.",
  },
  {
    title: "Why it stands out",
    description:
      "The strongest portfolio pieces are not generic ML demos. They show Dobot control, camera-driven reasoning, LLM-assisted planning, and automation systems that solve real tasks end to end.",
  },
  {
    title: "Technical direction",
    description:
      "Current work emphasizes deployable AI systems, reliable automation, clear reporting, and human-centered tools for robotics and operational decision-making.",
  },
];

export const educationEntries: EducationEntry[] = [
  {
    degree: "Master of Science in Robotics and Autonomous Systems (AI)",
    school: "Arizona State University",
    timeline: "Expected May 2027",
    detail:
      "Current graduate work focused on AI, autonomy, perception, and robotics systems.",
  },
  {
    degree: "Bachelor of Technology in Artificial Intelligence",
    school: "Amity University, Noida",
    timeline: "Graduated May 2025",
    detail:
      "Undergraduate foundation in artificial intelligence, machine learning, and applied software systems.",
  },
];

export const focusAreas: FocusArea[] = [
  {
    title: "Agentic robotics",
    description:
      "Connecting LLM and VLM style planning with Dobot control, camera perception, and safe task execution.",
  },
  {
    title: "Perception pipelines",
    description:
      "Computer vision workflows using OpenCV, calibration, visual detection, and robot-facing scene understanding.",
  },
  {
    title: "Automation systems",
    description:
      "End-to-end pipelines that generate documents, orchestrate workflows, and package outputs in clear, operator-ready formats.",
  },
];

export const experienceEntries: ExperienceEntry[] = [
  {
    role: "Perception & State Estimation Engineer – Remote Tree Operator",
    company: "Arizona State University (Global Futures Laboratory)",
    location: "Tempe, USA",
    timeline: "February 2026–Present",
    techStack: [
      "Python",
      "EKF",
      "Sensor Fusion",
      "PLC Data",
      "Sensor Analytics",
      "C++",
      "Rust",
    ],
    highlights: [
      "Engineered Python state estimation workflows to collect and analyze sensor telemetry data from 12 Mechanical Tree carbon-capture units with the lab.",
      "Analyzed equipment telemetry across 2 data sources to detect state estimation anomalies and generate technical findings with lab engineers.",
      "Consolidated LLM fallback reasoning for unresolved diagnostic cases, expanding from monitoring into active EKF troubleshooting with lab engineers.",
      "Expanded estimation scope from telemetry collection to diagnostic reporting over 12 monitored units, incorporating Rust execution checks.",
    ],
  },
  {
    role: "Intern – Technical and Market Research",
    company: "HCLTech",
    location: "Noida, India",
    timeline: "April 2024 – June 2024",
    techStack: [
      "Generative AI",
      "AI Models",
      "Technical Documentation",
      "Report Writing",
    ],
    highlights: [
      "Researched generative AI and state estimation models across 2 technical research areas, comparing EKF and UKF.",
      "Benchmarked AI product capabilities and Ceres across 2 research areas, with documented validation checks and sources.",
    ],
  },
  {
    role: "Robotics Software Engineering Intern",
    company: "RSRTechno",
    location: "Noida, India",
    timeline: "April 2022 – April 2024",
    techStack: [
      "Python",
      "scikit-learn",
      "Optuna",
      "SMOTE",
      "SHAP",
    ],
    highlights: [
      "Packaged trained VIO and laser odometry models as scikit-learn compatible artifacts to support repeatable inference, incorporating team feedback.",
      "Created improved state estimation models for 500K+ customer records using GTSAM and Ceres enhanced frameworks.",
      "Explained perception predictions with SHAP and Streamlit visualizations, reducing manual review time by 18% and communicating estimator risk.",
      "Crafted reproducible ML training workflows with EKF, UKF, class balancing, and Optuna hyperparameter tuning over 50+ test scenarios.",
    ],
  },
];

export const coreStack: string[] = [
  "Python",
  "C/C++",
  "ROS2",
  "OpenCV",
  "PyTorch",
  "TensorFlow",
  "scikit-learn",
  "ONNX",
];

export const featuredProjects: Project[] = [
  {
    title: "Agentic Robot Control via LLM/VLM",
    summary:
      "Turns natural-language block stacking instructions into repeatable Dobot Magician Lite pick-and-place sequences with HSV vision, affine camera-to-robot mapping, persistent state, and safety-aware plan execution.",
    tags: ["Robotics", "LLM", "Computer Vision", "Dobot"],
    githubUrl:
      "https://github.com/shivam15112003/Agentic-Robot-Control-via-LLM-VLM",
    demoUrl:
      "https://www.linkedin.com/posts/ss1511_robotics-dobot-computervision-activity-7401419150549843968-g7lK?utm_source=share&utm_medium=member_desktop&rcm=ACoAADOiEBcBfeZohokyDTXwG0fo2BslAbJFwUk",
    featured: true,
  },
  {
    title: "Vision-Centric Robotic Tic-Tac-Toe",
    summary:
      "A fully autonomous Tic-Tac-Toe robot on Dobot Magician Lite that uses an overhead camera to read the board, validate moves from vision, play with Minimax, and write the result directly on paper.",
    tags: ["Robotics", "Computer Vision", "Minimax", "Dobot"],
    githubUrl:
      "https://github.com/shivam15112003/Vision-Centric-Robotic-TicTacToe",
    demoUrl: "https://youtube.com/shorts/80Viijxftmc?si=0B3xEiCY_VNAyPee",
    featured: true,
  },
  {
    title: "General Automation Application Bot",
    summary:
      "A general automation application bot that searches online for roles and applies across any application portal — not only LinkedIn. It tailors resumes and cover letters with LLM support and uses safe click-and-type automation for structured application steps on any automation application flow.",
    tags: ["Automation", "LLM", "Selenium", "LaTeX"],
    githubUrl:
      "https://github.com/shivam15112003/LinkedIn-LLM-AutoApply-Bot",
    demoUrl:
      "https://www.linkedin.com/posts/ss1511_artificialintelligence-python-generativeai-activity-7408413956794486784-3F5z?utm_source=share&utm_medium=member_desktop&rcm=ACoAADOiEBcBfeZohokyDTXwG0fo2BslAbJFwUk",
    featured: true,
  },
  {
    title: "Dobot Maze Agentic Scene + Local Planner",
    summary:
      "Maze solving and execution on Dobot Magician Lite using pydobot, an agentic AI scene step, and a local Dijkstra-based path planner with both camera capture and saved-image support.",
    tags: ["Robotics", "Planning", "Gemini", "Dijkstra"],
    githubUrl:
      "https://github.com/shivam15112003/dobot-magician-lite-maze-agentic_github",
    demoUrl:
      "https://www.linkedin.com/posts/ss1511_asu-robotics-ai-activity-7394842320443072512-O4I-?utm_source=share&utm_medium=member_desktop&rcm=ACoAADOiEBcBfeZohokyDTXwG0fo2BslAbJFwUk",
    featured: true,
  },
  {
    title: "Autonomous Ops Analytics",
    summary:
      "An autonomous analytics pipeline scaffold that ingests CSV data, performs profiling and modeling, and produces LaTeX plus PDF reporting with optional Gemini-assisted planning and narrative sections.",
    tags: ["Data", "Analytics", "ML", "Reporting"],
    githubUrl: "https://github.com/shivam15112003/autonomous-data-analytics",
    featured: true,
  },
  {
    title: "Autonomous Diagnostic Agent",
    summary:
      "Agentic AI for industrial telemetry diagnostics, historical cycle analysis, and energy reasoning. Read-only diagnostic tools gather evidence across rounds while deterministic Python calculations handle the engineering math, keeping control actions outside the AI boundary.",
    tags: ["Agentic AI", "Telemetry", "Diagnostics", "Python"],
    githubUrl:
      "https://github.com/shivam15112003/Industrial-AI-diagnostic-agent",
    featured: true,
  },
];

export const publications: Publication[] = [
  {
    title: "Handcrafted AI: Designing Virtual Hardware for Hand Gesture-Based Interaction",
    summary:
      "Explores a virtual hardware simulation layer for gesture-based AI interaction using Mediapipe and OpenCV style pipelines for hands-free control.",
    venueYear: "ICPCT 2025",
    url: "https://ieeexplore.ieee.org/document/10939210",
  },
  {
    title:
      "Smart Interaction: Combining Special Gestures, Virtual Calculations, and IoT for Enhanced User Experience",
    summary:
      "Presents a hybrid interaction framework linking special gestures, virtual calculations, and IoT control for smart environment use cases.",
    venueYear: "ICIMA 2025",
    url: "https://doi.org/10.1109/ICIMA64861.2025.11074109",
  },
];


import { NavItem, Project } from './types.ts';
import portfolio from "./portfolio.json";

export const NAV_ITEMS: NavItem[] = [
  { label: 'Selected Solutions', href: '#work' },
  { label: 'The Methodology', href: '#about' },
  { label: 'Expertise', href: '#services' },
  { label: 'Connect', href: '#contact' }
];

// export const PROJECTS: Project[] = [
//   {
//     "id": "1",
//     "title": "CogniFlow CRM",
//     "description": "An AI-native CRM layer that predicts deal closure and automates lead scoring using custom LLM fine-tuning.",
//     "category": "AI & CRM",
//     "image": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
//     "techStack": ["Python", "OpenAI", "React", "Node.js"],
//     "githubUrl": "https://github.com/balendu/cogniflow-crm",
//     "liveUrl": "#"
//   },
//   {
//     "id": "2",
//     "title": "AutoAgent Pro",
//     "description": "A multi-agent autonomous framework that handles complex end-to-end business workflows without human intervention.",
//     "category": "Automations",
//     "image": "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
//     "techStack": ["LangChain", "Gemini API", "Make.com"],
//     "githubUrl": "https://github.com/balendu/autoagent-pro",
//     "liveUrl": "#"
//   },
//   {
//     "id": "3",
//     "title": "VoiceVoice AI",
//     "description": "A low-latency conversational AI agent for automated customer support, integrated directly with enterprise CRM systems.",
//     "category": "AI Voice",
//     "image": "https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&q=80&w=800",
//     "techStack": ["WebRTC", "FastAPI", "Deepgram", "Twilio"],
//     "githubUrl": "https://github.com/balendu/voicevoice-ai",
//     "liveUrl": "#"
//   },
//   {
//     "id": "4",
//     "title": "SyncBridge",
//     "description": "Enterprise-grade automation bridge connecting legacy CRM databases with modern AI-driven cloud services.",
//     "category": "Data Integration",
//     "image": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
//     "techStack": ["Go", "Docker", "PostgreSQL", "Kafka"],
//     "githubUrl": "https://github.com/balendu/syncbridge",
//     "liveUrl": "#"
//   },
//   {
//     "id": "5",
//     "title": "Insight Engine",
//     "description": "Automated data harvesting and processing pipeline that turns raw CRM activity into actionable executive insights.",
//     "category": "Business Intelligence",
//     "image": "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800",
//     "techStack": ["Snowflake", "dbt", "Python", "Tableau"],
//     "githubUrl": "https://github.com/balendu/insight-engine",
//     "liveUrl": "#"
//   }
// ];


export const PROJECTS: Project[] = portfolio.projects;
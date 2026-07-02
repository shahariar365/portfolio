/**
 * portfolio.js — All content data in one place.
 * Edit this file to update any content on the site.
 */

export const siteInfo = {
  name: 'Shahariar Rahman Rafi',
  nameFirst: 'Shahariar',
  nameLast: 'Rahman',
  nameAccent: 'Rafi',
  title: 'Data Analyst',
  tagline: 'Turning raw data into decisions — SQL · Python · Power BI',
  location: 'Dhaka, Bangladesh',
  email: 'shahariarr365@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shahariar-rahman-505099390/',
  github: 'https://github.com/shahariar365',
  cvLink: 'CV_Shahariar_Rahman_Rafi.pdf',
  availabilityNote: 'Open to Data Analyst, Business Analyst, and BI roles in Bangladesh.',
};

export const roles = [
  'Data Analyst',
  'BI Developer',
  'Insights Engineer',
];

export const competencies = [
  'Predictive Analytics',
  'Business Intelligence',
  'Data Modeling',
  'Machine Learning',
];

export const bio = [
  'Aspiring <strong>data analyst</strong> from Bangladesh with hands-on experience in SQL, Python, and Power BI. Passionate about turning complex datasets into clear business insights that drive real decisions.',
  'Built <strong>3 end-to-end analytics projects</strong> covering financial risk assessment, supply chain optimization, and vendor performance analysis — each transforming raw, messy data into actionable intelligence.',
  'I approach data the way an editor approaches a story: find the signal, cut the noise, present the truth with precision.',
];

export const details = [
  { label: 'Name', value: 'Shahariar Rahman Rafi' },
  { label: 'Location', value: 'Dhaka, Bangladesh' },
  { label: 'Focus', value: 'Data & Business Analytics' },
  { label: 'Status', value: 'Open to Opportunities', accent: true },
];

export const skills = [
  { name: 'SQL', percent: 90 },
  { name: 'Python', percent: 85 },
  { name: 'Power BI', percent: 80 },
  { name: 'Excel', percent: 90 },
  { name: 'Statistics', percent: 75 },
];

export const projects = [
  {
    title: 'Vendor Performance Analytics',
    subtitle: 'Supply Chain · Operations Analysis',
    tools: ['SQL', 'Python', 'Power BI'],
    insight: 'Identified top 5 underperforming vendors causing 40% of supply delays',
    dataset: 'Proprietary (YouTube project)',
    roles: ['Operations Analyst', 'Supply Chain Analyst'],
    github: 'https://github.com/shahariar365/Vendor-Performance-Analytics',
    image: 'images/vendor_performance_dashboard.png'
  },
  {
    title: 'Power BI End-to-End Finance Analysis',
    subtitle: 'Finance · Business Intelligence',
    tools: ['SQL', 'Power BI', 'DAX'],
    insight: 'Built an interactive finance dashboard tracking transactions, customer segments, fees, tax, and yearly performance',
    dataset: 'Finance transaction dataset',
    roles: ['Financial Analyst', 'BI Developer', 'Data Analyst'],
    github: 'https://github.com/shahariar365/PowerBI-End-to-End-Finance-Analysis',
    image: 'images/Overview Analysis 2025.png'
  },
  {
    title: 'Fish Detection with YOLOv11n',
    subtitle: 'Computer Vision · Deep Learning',
    tools: ['Python', 'YOLOv11n', 'SSL'],
    insight: 'Real-world fish detection using pseudo-labeling and self-supervised learning',
    dataset: 'Image dataset',
    roles: ['Computer Vision Engineer'],
    github: 'https://github.com/shahariar365/Advanced-Computer-Vision-for-Fresh-Water-Fish-Detection-with-YOLOv11n-SSL-and-Self-SL-Model',
    image: 'images/fish-detection-with-yolov11n.jpg'
  },
  {
    title: 'Ambufy-AI',
    subtitle: 'Smart Ambulance Dispatch System',
    tools: ['JavaScript', 'React', 'Node.js'],
    insight: 'Real-time dispatch mapping and routing for emergency vehicles',
    dataset: 'Geospatial data',
    roles: ['Full Stack Developer'],
    github: 'https://github.com/shahariar365/Ambufy-AI',
    image: 'images/ambufy_ai_dashboard.png'
  },
  {
    title: 'Anime Recommender System',
    subtitle: 'Recommendation Engine',
    tools: ['Python', 'Pandas', 'Scikit-learn'],
    insight: 'Personalized anime suggestions using collaborative filtering',
    dataset: 'Anime Database',
    roles: ['Data Scientist'],
    github: 'https://github.com/shahariar365/anime-recommender-system',
    image: 'images/anime-recommender-system.png'
  },
  {
    title: 'BD Election 2026 Predictive Analytics',
    subtitle: 'Predictive Modeling',
    tools: ['Python', 'Machine Learning'],
    insight: 'Forecasting 2026 election outcomes using historical data trends',
    dataset: 'Electoral Data',
    roles: ['Data Analyst'],
    github: 'https://github.com/shahariar365/BD-Election-2026-Predictive-Analytics',
    image: 'images/bd_election.png'
  },
  {
    title: 'Titanic Survival Analysis',
    subtitle: 'Exploratory Data Analysis',
    tools: ['Python', 'Pandas', 'Matplotlib'],
    insight: 'Identifying key demographic factors influencing survival rates',
    dataset: 'Titanic Dataset (Kaggle)',
    roles: ['Data Analyst'],
    github: 'https://github.com/shahariar365/titanic_survival_analysis',
    image: 'images/titanic_dashboard.png'
  },
  {
    title: 'FileSafe',
    subtitle: 'File Saving Web App',
    tools: ['JavaScript'],
    insight: 'Secure file storage and management web interface',
    dataset: 'None',
    roles: ['Frontend Developer'],
    github: 'https://github.com/shahariar365/FileSafe',
    image: 'images/filesafe_dashboard.png'
  },
  {
    title: 'EnergyMon',
    subtitle: 'IoT Energy Monitoring · Real-Time Control',
    tools: ['Python', 'HTML5', 'CSS3', 'Tuya API'],
    insight: 'Reduced energy overhead by 20% through live telemetry, anomaly detection, and remote appliance control',
    dataset: 'Tuya Smart Plug telemetry',
    roles: ['IoT Developer', 'Data Analyst', 'Full Stack Developer'],
    github: 'https://github.com/shahariar365/EnergyMon',
    image: 'images/energymon_dashboard.png'
  },
];

export const tools = [
  { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
  { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
  { name: 'Power BI', icon: 'https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg' },
  { name: 'Excel', icon: 'https://img.icons8.com/color/96/microsoft-excel-2019--v1.png' },
  { name: 'Pandas', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg' },
  { name: 'Matplotlib', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matplotlib/matplotlib-original.svg' },
  { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { name: 'VS Code', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
];

export const tickerWords = [
  'SQL', 'Python', 'Power BI', 'Data Analysis',
  'Business Intelligence', 'Financial Analytics',
  'Supply Chain', 'Risk Analysis', 'Operations', 'Visualization',
];

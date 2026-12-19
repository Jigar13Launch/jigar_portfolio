export const profile = {
  name: "Jigar Kalariya", role: "Angular Developer", location: "Ahmedabad, Gujarat, India",
  email: "jigarkalaria1@gmail.com", phone: "+91 7567208813",
  linkedin: "https://www.linkedin.com/in/jigar-kalaria-b364ab76/",
  github: "https://github.com/Jigar13Launch", resume: "/Jigar_Kalariya_Resume.pdf",
  summary: "Angular Developer with 3+ years of experience building and maintaining enterprise web applications using Angular, TypeScript, Node.js, Express.js and MongoDB. Experienced in Angular version upgrades (17 to 22), REST API integration, admin and ERP platforms, Google Maps integrations, and real-time captain tracking using Socket.IO. Hands-on with AWS infrastructure, Linux networking, Docker, Terraform and web application security testing."
};
export const skillGroups = [
  { title: "Frontend", skills: ["Angular 17–22", "TypeScript", "JavaScript", "HTML5", "CSS3 / SCSS", "Bootstrap", "Angular Material", "RxJS", "Reactive Forms"] },
  { title: "Backend & Data", skills: ["Node.js", "Express.js", "REST APIs", "Socket.IO", "JWT", "MongoDB", "Mongoose"] },
  { title: "Cloud & DevOps", skills: ["AWS EC2", "S3", "VPC", "Application Load Balancer", "Lambda", "API Gateway", "DynamoDB", "Docker", "Nginx", "PM2", "Terraform", "GitHub Actions", "CI/CD"] },
  { title: "Networking & Security", skills: ["Kali Linux", "Linux Network Namespaces", "iproute2", "iptables", "WireGuard", "tcpdump", "OWASP ZAP"] },
  { title: "Tools & APIs", skills: ["Git", "GitHub", "Postman", "Google Maps API", "Google Routes API", "Google Cloud Console", "VS Code"] }
];
export const experiences = [{ role: "Angular Developer", company: "Launchpad Technology", location: "Ahmedabad, Gujarat", period: "December 2023 — Present", bullets: [
  "Develop and maintain enterprise admin panels, dispatcher applications and ERP modules using Angular, TypeScript, HTML and SCSS.",
  "Upgrade Angular applications across major versions, including migration work from Angular 17 to Angular 22, addressing compatibility, maintainability and performance.",
  "Build and integrate backend functionality using Node.js, Express.js, MongoDB and Mongoose; design and consume REST APIs.",
  "Implement Google Maps-based ride-hailing workflows, including live captain movement and location visualization in the dispatcher application using Socket.IO.",
  "Develop trip management, driver/customer administration, pricing, zones, earnings, payouts, reports and analytics.",
  "Support AWS deployment and server operations using EC2, S3, Application Load Balancer, Nginx and PM2; work with Docker and Terraform in cloud infrastructure tasks."
]}];
export const productProjects = [
 { number:"01", name:"Kaiian Admin & Dispatcher Platform", category:"Ride-hailing & delivery operations", description:"Administrative and dispatch workflows for a taxi and delivery platform, bringing operational configuration and trip management into a unified interface.", contributions:["City and service configuration, fare and zone pricing, driver/customer management, trips, earnings, payouts and operational analytics.","Dispatcher workflows for ride creation, manual driver assignment, trip lifecycle monitoring, route visualization and trip sharing.","Live captain location tracking experience using Google Maps and Socket.IO."], stack:["Angular","TypeScript","RxJS","REST APIs","Google Maps","Socket.IO","deck.gl"], icon:"map" },
 { number:"02", name:"Court Management System", category:"Court operations & administration", description:"Administrative application supporting court operations, workforce allocation and day-to-day operational records.", contributions:["Court post allocation, court search, staff and role administration, and shift scheduling.","Daily logs, handover checklists, post status, staff assignment interfaces and operational reporting.","Form-driven administrative screens and dashboard views."], stack:["Angular","TypeScript","Bootstrap","RxJS","ApexCharts"], icon:"landmark" },
 { number:"03", name:"Hexx Admin", category:"Freelance services marketplace", description:"Administration portal for a Fiverr-style services marketplace, supporting marketplace operations and buyer-seller order workflows.", contributions:["User management, service categories and subcategories, plans and packages.","Order tracking, notifications and dashboard summaries.","Order detail workflows with buyer-seller conversations, delivery/revision actions and quick responses."], stack:["Angular","TypeScript","Firebase","Bootstrap","Socket.IO"], icon:"store" }
];
export const engineeringProjects = [
 { number:"01", name:"Node.js Backend CI/CD Pipeline — AWS EC2", description:"Automated backend deployment using GitHub Actions, AWS IAM OIDC authentication and AWS Systems Manager, without long-lived AWS access keys in GitHub Secrets.", stack:["GitHub Actions","AWS EC2","IAM OIDC","AWS SSM","Node.js","PM2","Nginx","Ubuntu"], href:"https://github.com/Jigar13Launch/erp-backend-cicd-aws-ec2", type:"DevOps" },
 { number:"02", name:"Angular Frontend CI/CD Pipeline — AWS Amplify", description:"Configured continuous integration and deployment for an Angular application, automating dependency installation, production builds and Amplify Hosting deployment.", stack:["Angular","GitHub","AWS Amplify","npm","CI/CD"], href:"https://github.com/Jigar13Launch/erp-frontend-cicd-aws-amplify", type:"DevOps" },
 { number:"03", name:"Linux Network Namespaces & Enterprise Routing Lab", description:"Built a simulated headquarters-to-branch network with isolated client/router namespaces and a point-to-point WAN link; configured routing, firewall policies and packet-level connectivity tests.", stack:["Kali Linux","Network Namespaces","iproute2","veth","Static Routing","iptables","tcpdump"], href:"https://github.com/Jigar13Launch/linux-enterprise-routing-lab", type:"Networking" },
 { number:"04", name:"Containerized Zero-Trust VPN Gateway & Traffic Inspection Lab", description:"Created a two-site VPN lab using WireGuard gateways, isolated Docker networks and public-key peer authentication; enforced least-privilege forwarding rules and inspected traffic.", stack:["Docker Compose","WireGuard","Alpine Linux","iptables","tcpdump"], href:"https://github.com/Jigar13Launch/containerized-zero-trust-vpn-lab", type:"Security" },
 { number:"05", name:"Terraform-Based AWS VPC Infrastructure", description:"Provisioned and verified a VPC with public and private subnets, an Internet Gateway and separate route tables using Terraform Infrastructure as Code.", stack:["AWS VPC","Terraform","AWS CLI","Internet Gateway","Route Tables"], href:"https://github.com/Jigar13Launch/Terraform-Based-AWS-VPC-Infrastructure", type:"Cloud" },
 { number:"06", name:"Serverless Portfolio Contact Form on AWS", description:"Built a serverless contact-form workflow using API Gateway, Lambda and DynamoDB, with input validation and scoped IAM permissions.", stack:["API Gateway","AWS Lambda","DynamoDB","Python 3.11","IAM"], href:"https://github.com/Jigar13Launch/Serverless-Portfolio-Contact-Form-on-AWS", type:"Cloud" }
];
export const certifications = [
 { name:"Cybersecurity Fundamentals", issuer:"Infosys Springboard", date:"February 2026" },
 { name:"Implementing an NIS2 Cyber Security Program", issuer:"Skillsoft", date:"February 2026", credential:"175121583" }
];
export const education = [
 { degree:"M.Sc. Marine Biology", institution:"Maharaja Krishnakumarsinhji Bhavnagar University (MKBU)", year:"2022" },
 { degree:"Bachelor of Fisheries Science (B.F.Sc.)", institution:"Junagadh Agricultural University", year:"2018" }
];

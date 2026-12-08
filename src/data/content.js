/* ============================================================================
 *  CodeCult — SINGLE SOURCE OF CONTENT
 *  Everything on the site is edited from this one file.
 * ========================================================================= */

export const site = {
  name: 'CodeCult',
  college: 'KIET, Ghaziabad',
  collegeFull: 'KIET Deemed to be University, Ghaziabad',
  tagline: 'We don’t just learn the cloud. We build on it.',
  description:
    'CodeCult is a student collective at KIET, Ghaziabad learning AWS by building real things in public. First project: Vaygo, a ride-hailing app.',
  url: 'https://aviralmadhvan24.github.io/CodeCult',
  repo: 'https://github.com/aviralMadhvan24/CodeCult',
  ogImage: '/og.svg',
};

/* Only the channels that actually exist. Add a `discord` or `email` key here
   once there is a real one, and the link shows up in the Join section and the
   footer on its own — nothing is rendered for a key that is absent. */
export const socials = {
  github: site.repo,
  linkedin: 'https://www.linkedin.com/company/codecult-community/',
};

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Mentor', href: '#mentor' },
  { label: 'Team', href: '#team' },
  { label: 'Journey', href: '#journey' },
  { label: 'Join', href: '#join' },
];

/* ---------------------------------------------------------------- hero term */
export const terminalLines = [
  { cmd: 'git init vaygo', out: 'Initialized empty repository' },
  { cmd: 'aws configure --profile codecult', out: 'profile codecult ready' },
  { cmd: 'terraform plan', out: 'Plan: 9 to add, 0 to change, 0 to destroy.' },
  { cmd: 'npx expo start', out: 'Metro waiting on exp://192.168.1.12:8081' },
  { cmd: 'echo "project one: vaygo"', out: 'project one: vaygo' },
];

/* ------------------------------------------------------------------- about */
export const features = [
  {
    icon: 'FlaskConical',
    title: 'Hands-on Labs',
    body:
      'Weekly build sessions in a real AWS account. No slideware — you leave with a console tab open and something running.',
    tag: 'lab/',
  },
  {
    icon: 'Rocket',
    title: 'Real Deployments',
    body:
      'Every project ships to a public URL with IaC, CI/CD and a cost budget. If it is not deployed, it is not done.',
    tag: 'ship/',
  },
  {
    icon: 'Users',
    title: 'Peer Learning',
    body:
      'Pair-built architectures, open design reviews and people who answer at 2am. Most of us have not done this before, which is the point.',
    tag: 'peers/',
  },
  {
    icon: 'BadgeCheck',
    title: 'Certifications',
    body:
      'Study pods for Cloud Practitioner and Solutions Architect, run alongside whatever we are building that month.',
    tag: 'cert/',
  },
];

/* ---------------------------------------------------------------- marquee */
export const services = [
  'EC2', 'S3', 'Lambda', 'DynamoDB', 'API Gateway', 'CloudFront', 'RDS', 'IAM',
  'CloudWatch', 'ECS', 'SNS', 'SQS', 'Route 53', 'Glue', 'Athena', 'Cognito',
  'Step Functions', 'EventBridge', 'ECR', 'CodePipeline', 'Amplify', 'Bedrock',
  'Kinesis', 'Secrets Manager', 'CloudFormation', 'EKS',
];

/* --------------------------------------------------------------- projects */
/* One project, because we started in December 2026 and this is it.
   Add entries to `filters` once there is more than one category to filter. */
export const filters = ['All'];

export const projects = [
  {
    id: 'vaygo',
    name: 'Vaygo',
    category: 'In build',
    blurb:
      'A ride-hailing app in the spirit of Uber and Ola — rider app, driver app and the matching service in between. Our first project.',
    stack: ['React Native', 'Node.js', 'API Gateway', 'Lambda', 'DynamoDB', 'Location Service', 'Cognito'],
    arch: ['Rider app', 'API Gateway', 'Matching Lambda', 'DynamoDB'],
    github: '',
    demo: '',
    learnedLabel: 'what we are figuring out',
    problem:
      'We wanted a first project big enough to teach us the whole stack instead of one service. A cab app forces the hard parts into the open: live location, matching a rider to the nearest driver, trip state that cannot be lost halfway, fares, and two apps that have to agree with each other in real time.',
    architecture:
      'The plan: an Expo/React Native app for riders and one for drivers, both authenticating through Cognito. Driver location pings land on an HTTP API in API Gateway and are written to DynamoDB with a geohash key, so a matching Lambda can query nearby drivers cheaply. Trip state lives in a single DynamoDB table and moves through requested → matched → ongoing → completed, with ride offers pushed to drivers over WebSockets. Amazon Location Service handles geocoding and routing; SNS sends the OTP and the trip receipt.',
    learned: [
      'How to index live driver positions so “find the nearest driver” is a key lookup and not a full table scan.',
      'Where trip state should actually live, and what happens to a ride when a phone loses signal mid-trip.',
      'How to keep the whole thing inside a student budget — what costs money per request and what does not.',
    ],
    metrics: [
      { k: 'Status', v: 'In build' },
      { k: 'Started', v: 'Dec 2026' },
      { k: 'Team', v: '13' },
    ],
  },
];

/* ----------------------------------------------------------------- mentor */
/* Faculty mentor. Details transcribed from his bold.pro profile.
   `photo` is optional -- without one an initials monogram is rendered. */
export const mentor = {
  name: 'Dr. Ankur Bhardwaj',
  role: 'Associate Professor · Faculty Mentor',
  title: 'Educator · Career Navigator',
  location: 'Ghaziabad, Uttar Pradesh',
  bio: 'Our faculty mentor and the reason half of this club knows what a deployment pipeline actually is. He teaches the DevOps and cloud track, reviews our architectures before they reach production, and keeps pushing the collective to build in public.',
  expertise: ['DevOps', 'AWS', 'CI/CD', 'Docker', 'Kubernetes'],
  links: {
    linkedin: 'https://www.linkedin.com/in/dr-ankur-bhardwaj-61ba5154',
    github: 'https://github.com/ankurbhardwajkiet',
    blog: 'https://ankurbhardwaj.hashnode.dev',
  },
};

/* ------------------------------------------------------------------- team */
/* `role`, `photo`, `github` and `linkedin` are all optional — anything left
   out simply is not rendered, instead of pointing somewhere that does not
   exist. No `photo` means a generated initials avatar. */
export const team = [
  {
    name: 'Aviral Madhvan',
    focus: 'Serverless & IaC',
    github: 'https://github.com/aviralMadhvan24',
    linkedin: 'https://www.linkedin.com/in/aviral-madhvan-801481218/',
  },
  {
    name: 'Arnav Gautam',
    focus: 'CI/CD & containers',
    github: 'https://github.com/arnavgautam0209',
    linkedin: 'https://www.linkedin.com/in/arnavgautam0209/',
  },
  {
    name: 'Ashish Sah',
    focus: 'Lakehouse & Athena',
    github: 'https://github.com/Ashish-Sah-2428',
    linkedin: 'https://www.linkedin.com/in/ashishsah01',
  },
  {
    name: 'Nishant Tripathi',
    focus: 'Least privilege, always',
    github: 'https://github.com/Tripathi-Nishant',
    linkedin: 'https://www.linkedin.com/in/nishant-tripathi-206560250/',
  },
  {
    name: 'Atharv Gupta',
    focus: 'S3 + CloudFront edge',
    github: 'https://github.com/Atharvgupta99',
    linkedin: 'https://www.linkedin.com/in/atharvgupta0408/',
  },
  {
    name: 'Vatsala Sahu',
    focus: 'Workshops & onboarding',
    github: 'https://github.com/vatsala77',
    linkedin: 'https://www.linkedin.com/in/vatsala-sahu-918366362/',
  },
  {
    name: 'Rajeev Singh',
    focus: 'Terraform & AWS',
    github: 'https://github.com/RAJEEV-SINGH-rg',
    linkedin: 'https://www.linkedin.com/in/rajeev-singh-5026aa32b/',
  },
  {
    name: 'Avani Sharma',
    focus: 'Terraform & AWS',
    github: 'https://github.com/Avanisharma2005',
    linkedin: 'https://www.linkedin.com/in/avanisharma25/',
  },
  {
    name: 'Avni Khare',
    focus: 'Terraform & AWS',
    github: 'https://github.com/avnikhare',
    linkedin: 'https://www.linkedin.com/in/avni-khare-314a17328/',
  },
  {
    name: 'Anushka Sharma',
    focus: 'Lambda & API Gateway',
    github: 'https://github.com/anushka-sharma2',
    linkedin: 'https://www.linkedin.com/in/anushka-sharma-b90bba327/',
  },
  {
    name: 'Shreya Gupta',
    focus: 'Containers & automation',
    github: 'https://github.com/Shreya-Gupta0485',
    linkedin: 'https://www.linkedin.com/in/shreya-gupta-501b76368/',
  },
  {
    name: 'Arsal Masood',
    focus: 'VPC & edge routing',
    github: 'https://github.com/Aruu4u',
    linkedin: 'https://www.linkedin.com/in/arsal-masood-02b620327',
  },
  {
    name: 'Krishna Gupta',
    focus: 'Linux & cloud tooling',
    github: 'https://github.com/Krishna-gupta11',
  },
];

/* ---------------------------------------------------------------- journey */
export const milestones = [
  {
    date: 'Dec 2026',
    title: 'CodeCult starts',
    body: 'A group of students, one shared AWS account and a free-tier budget we are determined not to blow.',
    tag: 'origin',
  },
  {
    date: 'Dec 2026',
    title: 'Project one picked: Vaygo',
    body: 'We wanted something that would not fit in a weekend. A ride-hailing app it is — rider app, driver app, matching in between.',
    tag: 'pick',
  },
  {
    date: 'Now',
    title: 'Building in public',
    body: 'Architecture diagrams, bills and the things we get wrong all go up as we go. Come break something with us.',
    tag: 'next',
  },
];

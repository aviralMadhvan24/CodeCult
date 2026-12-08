/* ============================================================================
 *  CodeCult — SINGLE SOURCE OF CONTENT
 *  Everything on the site is edited from this one file.
 *  Search for  TODO  to find the placeholders you should personalise.
 * ========================================================================= */

export const site = {
  name: 'CodeCult',
  // TODO: replace with your actual college / university
  college: 'NIT Jalandhar',
  tagline: 'We don’t just learn the cloud. We build on it.',
  description:
    'CodeCult is a student collective shipping real-world AWS projects — hands-on, in public, one deployment at a time.',
  url: 'https://codecult.dev',
  email: 'hello@codecult.dev',
  ogImage: '/og.svg',
};

export const socials = {
  github: 'https://github.com/codecult',
  linkedin: 'https://linkedin.com/company/codecult',
  discord: 'https://discord.gg/codecult',
  email: `mailto:${site.email}`,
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
      'Pair-built architectures, open design reviews and a Discord that answers at 2am. Nobody here has done this before, which is the point.',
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
   Add a filter value here once there is more than one category to filter. */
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
      'The plan: an Expo/React Native app for riders and one for drivers, both authenticating through Cognito. Driver location pings land on an HTTP API in API Gateway and are written to DynamoDB with a geohash key so a matching Lambda can query nearby drivers cheaply. Trip state lives in a single DynamoDB table and moves through requested → matched → ongoing → completed, with ride offers pushed to drivers over WebSockets. Amazon Location Service handles geocoding and routing; SNS sends the OTP and trip receipts.',
    learned: [
      'How to index live driver positions so "find the nearest driver" is a key lookup and not a full table scan.',
      'Where trip state should actually live, and what happens to a ride when a phone loses signal mid-trip.',
      'How to keep the whole thing inside a student budget — what costs money per request and what does not.',
    ],
    metrics: [
      { k: 'Status', v: 'In build' },
      { k: 'Started', v: 'Dec 2026' },
      { k: 'Team', v: '6' },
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
/* TODO: swap in your real members. `photo` is optional — leave it out and a
   gradient initials avatar is generated automatically. */
export const team = [
  {
    name: 'Aviral Madhvan',
    role: 'Founder · Cloud Architect',
    certs: ['SAA-C03', 'CLF-C02'],
    focus: 'Serverless & IaC',
    github: 'https://github.com/',
    linkedin: 'https://linkedin.com/in/',
  },
  {
    name: 'Avani Khare',
    role: 'DevOps Lead',
    certs: ['DOP-C02'],
    focus: 'CI/CD & containers',
    github: 'https://github.com/',
    linkedin: 'https://linkedin.com/in/',
  },
  {
    name: 'Kabir Nair',
    role: 'Data Engineering Lead',
    certs: ['DEA-C01'],
    focus: 'Lakehouse & Athena',
    github: 'https://github.com/',
    linkedin: 'https://linkedin.com/in/',
  },
  {
    name: 'Ananya Verma',
    role: 'Security & IAM',
    certs: ['SCS-C02', 'CLF-C02'],
    focus: 'Least privilege, always',
    github: 'https://github.com/',
    linkedin: 'https://linkedin.com/in/',
  },
  {
    name: 'Dev Patel',
    role: 'Frontend & Hosting',
    certs: ['CLF-C02'],
    focus: 'S3 + CloudFront edge',
    github: 'https://github.com/',
    linkedin: 'https://linkedin.com/in/',
  },
  {
    name: 'Meera Iyer',
    role: 'Community & Labs',
    certs: ['CLF-C02'],
    focus: 'Workshops & onboarding',
    github: 'https://github.com/',
    linkedin: 'https://linkedin.com/in/',
  },
];

/* ---------------------------------------------------------------- journey */
export const milestones = [
  {
    date: 'Dec 2026',
    title: 'CodeCult starts',
    body: 'A handful of students, one shared AWS account and a free-tier budget we are determined not to blow.',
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

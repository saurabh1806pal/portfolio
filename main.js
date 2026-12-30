const projects = [
  {
    num:"01",
    name:"Retrieval Augmented Pipeline App",
    desc:"A scalable backend system for a RAG-based application integrating LLMs with efficient data retrieval layers.",
    points:[
      "Architected and deployed a scalable backend system for a RAG-based application, integrating LLM APIs with efficient data retrieval layers.",
      "Developed APIs and services to handle query processing, context retrieval, and response generation with minimal latency.",
      "Improved system performance by implementing optimized caching, indexing, and request handling mechanisms.",
    ],
    tech:["OpenAI API","LLM Integration","RAG","Python","FastAPI","Vector DB","Caching","API Design"]
  },
  {
    num:"02",
    name:"AI Insight Driven B2C App",
    desc:"A multi-tenant e-commerce platform with Shopify Grade Admin Controls, catalog, order and inventory management, Razorpay payments - idempotency and reconciliation, and observability.",
    points:[
      "Architected and scaled a multi-tenant e-commerce platform using Next.js, React, Express, and MongoDB enabling seamless vendor onboarding and high-throughput order processing.",
      "Designed and integrated fault-tolerant payment infrastructure with Stripe, ensuring secure transaction handling and idempotency.",
      "Engineered a robust authentication and authorization system using Supabase with role-based access control.",
      "Implemented observability and monitoring with Sentry, reducing production issues through proactive error tracking.",
    ],
    tech:["Next.js","React","Express","MongoDB","Stripe","Supabase","Sentry","Redux","RBAC"]
  },
  {
    num:"03",
    name:"Project Management App",
    desc:"A multi-tenant project management platform with workspaces, tasks, RBAC, background jobs, and real-time analytics.",
    points:[
      "Architected a multi-tenant project management platform using React, Node.js, Express, and Neon PostgreSQL for organizations to manage workspaces and teams at scale.",
      "Designed RBAC and authentication using Clerk, supporting secure user onboarding and granular permission handling.",
      "Built an event-driven notification system using Inngest for background jobs, automating task assignment emails and due-date reminders.",
      "Engineered real-time project analytics and task tracking features with progress metrics and completion rate dashboards.",
    ],
    tech:["React","Node.js","Express","PostgreSQL","Neon","Clerk","Inngest","Redux","Analytics"]
  },
  {
    num:"04",
    name:"El Apunté — Note Taking App",
    desc:"A secure, full-featured note-taking application with JWT authentication and clean CRUD operations.",
    points:[
      "Developed El Apunté, a secure note-taking application with JWT-based authentication enabling protected user sessions and access control.",
      "Implemented full CRUD functionality for notes management — create, edit, delete, and organize with efficient backend APIs.",
      "Designed a scalable and responsive architecture ensuring fast data retrieval, clean UI interactions, and reliable state management.",
    ],
    tech:["React","Node.js","MongoDB","JWT","Express","REST API","Responsive UI"]
  },
  {
    num:"05",
    name:"Full Stack Community Marketplace App",
    desc:"A social profile marketplace enabling users to buy/sell accounts with chat, listings, filters, and secure purchase flow.",
    points:[
      "Built a full-stack social profile marketplace enabling users to buy/sell accounts with advanced features like listings, filters, chat, and secure purchase flow.",
      "Implemented authentication and subscription billing using Clerk, supporting email/Google login and premium plans with free trials.",
      "Integrated Stripe payment gateway for secure transactions and automated order handling with credential delivery via email.",
      "Designed scalable backend using Neon (serverless PostgreSQL) with state management via Redux Toolkit and background job processing.",
      "Developed responsive frontend using React (Vite) + Tailwind CSS with dynamic routing, real-time chat, admin dashboard, and optimized media via ImageKit.",
    ],
    tech:["React","Vite","Tailwind CSS","Node.js","Neon PostgreSQL","Clerk","Stripe","Redux Toolkit","ImageKit","Real-time Chat"]
  },
  {
    num:"06",
    name:"AirBnB Style Application",
    desc:"A full-featured AirBnB clone with accurate theming, JWT auth, Stripe payments, RBAC, and MERN stack.",
    points:[
      "Built a complete AirBnB-style rental platform using the MERN stack with accurate theme and UI fidelity.",
      "Implemented JWT-based authentication and role-based access control for hosts, guests, and admin roles.",
      "Integrated Stripe payment gateway for secure booking transactions and automated receipt generation.",
      "Designed property listing flows with search, filters, maps integration, and booking management.",
    ],
    tech:["MongoDB","Express","React","Node.js","JWT","Stripe","RBAC","MERN Stack","CSS3"]
  },
];

const grid = document.getElementById('projectsGrid');
projects.forEach((p)=>{
  const card = document.createElement('div');
  card.className='project-card reveal';
  card.innerHTML=`
    <div class="proj-header">
      <div class="proj-num">${p.num}</div>
      <div class="proj-arrow">↗</div>
    </div>
    <div class="proj-name">${p.name}</div>
    <div class="proj-desc">${p.desc}</div>
    <div class="proj-tech-preview">${p.tech.slice(0,4).map(t=>`<span class="proj-tag">${t}</span>`).join('')}${p.tech.length>4?`<span class="proj-tag">+${p.tech.length-4}</span>`:''}</div>
  `;
  card.addEventListener('click',()=>openModal(p));
  grid.appendChild(card);
});

function openModal(p){
  document.getElementById('modalEyebrow').textContent='Project '+p.num;
  document.getElementById('modalTitle').textContent=p.name;
  document.getElementById('modalPoints').innerHTML=p.points.map(pt=>`<li>${pt}</li>`).join('');
  document.getElementById('modalTech').innerHTML=p.tech.map(t=>`<span class="modal-tech-tag">${t}</span>`).join('');
  document.getElementById('modalBackdrop').classList.add('open');
  document.body.style.overflow='hidden';
}
document.getElementById('modalClose').addEventListener('click',closeModal);
document.getElementById('modalBackdrop').addEventListener('click',e=>{if(e.target===e.currentTarget)closeModal();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});
function closeModal(){
  document.getElementById('modalBackdrop').classList.remove('open');
  document.body.style.overflow='';
}


// United HealthGroup Time Period

function approxYearsFromJune2026(targetDate = new Date()) {
  const startMs = Date.UTC(2026, 4, 1);
  const endMs = targetDate.getTime();
  const msPerYear = 365.25 * 24 * 60 * 60 * 1000;

  return (endMs - startMs) / msPerYear;
}

const unitedHealthGroupTimePeriod = approxYearsFromJune2026().toFixed(1);
document.getElementById('united-healthgroup-timeperiod').textContent = unitedHealthGroupTimePeriod;

// THEME
const toggle = document.getElementById('themeToggle');
let isDark = true;
toggle.addEventListener('click',()=>{
  isDark=!isDark;
  document.documentElement.setAttribute('data-theme',isDark?'dark':'light');
  toggle.textContent=isDark?'🌙':'☀️';
});

// SCROLL REVEAL
const observer=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');}});
},{threshold:0.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
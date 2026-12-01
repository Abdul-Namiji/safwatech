const $=s=>document.querySelector(s),R=document.documentElement;
/* theme */
$('#th').onclick=()=> {
    const d=(R.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'))==='dark'?'light':'dark';
    R.dataset.theme=d;
    try {
        localStorage.setItem('safwa-theme',d)
    }
    catch(e) {
    }
}
;
try {
    const s=localStorage.getItem('safwa-theme');
    if(s)R.dataset.theme=s
}
catch(e) {
}
$('#yr').textContent=new Date().getFullYear();
/* mobile menu */
const bar=$('#bar'),bg=$('#bg');
bg.onclick=()=> {
    const o=bar.classList.toggle('open');
    bg.setAttribute('aria-expanded',o);
    document.body.style.overflow=o?'hidden':''
}
;
document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>{bar.classList.remove('open');bg.setAttribute('aria-expanded',false);document.body.style.overflow=''}));
/* services */
const S=[['Web Development','Fast, accessible websites that present your organisation clearly and work on every device.',['Corporate and business sites','E-commerce stores','Performance and SEO']], ['Software Development','Custom software built around how your team actually works.',['Internal tools and dashboards','Web applications','Integrations with existing systems']], ['Mobile Application Development','Mobile apps for Android and iOS, designed for real use on real phones.',['Android and iOS apps','Location-aware features','Clear, touch-friendly interfaces']], ['Digital Solutions','End-to-end digital products, from first idea to a working release.',['Product planning','Design and build','Launch and improvement']], ['Technology Consultancy','Independent guidance on which technology fits your goals and budget.',['Needs assessment','Tool and platform selection','Roadmaps']], ['IT Solutions and Support','Dependable help keeping your systems running.',['Setup and configuration','Ongoing support','Training for your team']], ['Digital Transformation','Practical steps to move manual processes onto digital tools.',['Process review','Phased adoption','Staff onboarding']], ['Emerging Technology and Innovation','Exploring AI, automation and robotics with a focus on useful outcomes.',['Prototyping and pilots','Awareness and education','Applied research']]];
const sl=$('#sl'),sp=$('#sp');
function pick(i) {
    [...sl.children].forEach((b,j)=>{b.setAttribute('aria-selected',i==j);b.tabIndex=i==j?0:-1});
    const d=S[i];
    sp.className='sp';
    void sp.offsetWidth;
    sp.className='sp sw';
    sp.innerHTML='<h3>'+d[0]+'</h3><p>'+d[1]+'</p><ul>'+d[2].map(x=>'<li>'+x+'</li>').join('')+'</ul>';
    sp.setAttribute('aria-labelledby','s'+i)
}
S.forEach((d,i)=>{const b=document.createElement('button');b.id='s'+i;b.setAttribute('role','tab');b.setAttribute('aria-controls','sp');b.textContent=d[0];b.onclick=()=>pick(i);b.onkeydown=e=>{const k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();const n=(i+k+S.length)%S.length;pick(n);sl.children[n].focus()}};sl.append(b)});
pick(0);
/* reveal */
document.querySelectorAll('.vals,.ia,.who').forEach(g=>{g.classList.remove('rv');[...g.children].forEach((c,i)=>{c.classList.add('rv');c.style.setProperty('--d',i*70+'ms')})});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);setTimeout(()=>e.target.style.removeProperty('--d'),1200)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
/* active nav */
const links=[...document.querySelectorAll('#nav a')],so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('section[id]').forEach(s=>so.observe(s));
/* card spotlight + magnetic buttons */
const fine=matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
if(fine) {
    document.querySelectorAll('.card').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}));
    document.querySelectorAll('.mag').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')})
}
/* hero network */
(function(){const c=$('#net'),x=c.getContext('2d');let W,H,P=[],run=true;const rm=matchMedia('(prefers-reduced-motion:reduce)').matches; function size(){const d=Math.min(devicePixelRatio||1,2);W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);const n=Math.round(Math.min(70,W*H/16000));P=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}))} function col(){return getComputedStyle(R).getPropertyValue('--g').trim()||'#35e82f'} function draw(){x.clearRect(0,0,W,H);const k=col();x.fillStyle=k;x.strokeStyle=k;for(const p of P){if(!rm){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1}x.globalAlpha=.7;x.beginPath();x.arc(p.x,p.y,1.8,0,7);x.fill()} for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const dx=P[i].x-P[j].x,dy=P[i].y-P[j].y,d=dx*dx+dy*dy;if(d<17000){x.globalAlpha=(1-d/17000)*.35;x.beginPath();x.moveTo(P[i].x,P[i].y);x.lineTo(P[j].x,P[j].y);x.stroke()}} if(run&&!rm)requestAnimationFrame(draw)} new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!run){run=true;draw()}run=v}).observe(c); let t;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(()=>{size();if(rm)draw()},200)});size();draw()})();
if(fine) {
    const h=$('.hero');
    let q;
    h.addEventListener('pointermove',e=>{if(q)return;q=requestAnimationFrame(()=>{q=0;const r=h.getBoundingClientRect();h.style.setProperty('--px',((e.clientX-r.left)/r.width-.5).toFixed(3));h.style.setProperty('--py',((e.clientY-r.top)/r.height-.5).toFixed(3))})})
}
/* menu: Escape and resize reset */
const closeM=()=> {
    bar.classList.remove('open');
    bg.setAttribute('aria-expanded',false);
    document.body.style.overflow=''
}
;
addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('open')){closeM();bg.focus()}});
matchMedia('(min-width:901px)').addEventListener('change',e=>{if(e.matches)closeM()});
/* CTAs that prefill the contact form */
document.addEventListener('click',e=>{const a=e.target.closest('[data-topic]');if(!a)return;const m=$('#m');$('#t').value=a.dataset.topic;if(!m.value.trim())m.value=a.dataset.msg||'';if(a.tagName==='BUTTON')$('#contact').scrollIntoView({behavior:'smooth'});setTimeout(()=>$('#n').focus({preventScroll:true}),700)});
/* clear field errors while typing; follow system theme until a choice is saved */
$('#fm').addEventListener('input',e=>{if(e.target.hasAttribute('aria-invalid')){e.target.removeAttribute('aria-invalid');const r=$('#e-'+e.target.id);if(r)r.textContent=''}});
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>{try{if(localStorage.getItem('safwa-theme'))return}catch(x){}delete R.dataset.theme});


/* =========================================
   SAFWA CONTACT FORM
   Direct email delivery through FormSubmit
========================================= */

const F = $('#fm');
const status = $('#ok');
const sendButton = F.querySelector('button[type="submit"]');

/* Validate individual fields */
function validateField(id, message, test) {
    const field = $('#' + id);
    const error = $('#e-' + id);

    const valid = test(field.value.trim());

    field.setAttribute('aria-invalid', String(!valid));
    error.textContent = valid ? '' : message;

    if (valid) {
        field.removeAttribute('aria-describedby');
    } else {
        field.setAttribute('aria-describedby', error.id);
    }

    return valid;
}

/* Handle form submission */
F.addEventListener('submit', async function (event) {

    event.preventDefault();

    // Validate all required fields.
    const valid = [
        validateField(
            'n',
            'Please enter your full name.',
            value => value.length > 1
        ),

        validateField(
            'e',
            'Please enter a valid email address.',
            value => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)
        ),

        validateField(
            'm',
            'Please enter a message of at least 10 characters.',
            value => value.length >= 10
        )
    ];

    if (valid.includes(false)) {
        F.querySelector('[aria-invalid="true"]').focus();
        return;
    }

    // Collect visitor information.
    const name = $('#n').value.trim();
    const email = $('#e').value.trim();
    const organisation = $('#o').value.trim() || 'Not provided';
    const topic = $('#t').value;
    const message = $('#m').value.trim();

    // Prepare the email content.
    const subject = `New SAFWA Enquiry: ${topic}`;

    const emailData = {

        name: name,

        email: email,

        _replyto: email,

        organisation: organisation,

        topic: topic,

        message: message,

        _subject: subject

    };

    // Show sending status.
    const originalText = sendButton.textContent;

    sendButton.disabled = true;
    sendButton.textContent = 'Sending enquiry...';

    status.textContent = 'Please wait. Your enquiry is being sent...';

    try {

        // Send the enquiry to SAFWA's email address.
        const response = await fetch(
            'https://formsubmit.co/ajax/safwatech026@gmail.com',
            {
                method: 'POST',

                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },

                body: JSON.stringify(emailData)
            }
        );

        const result = await response.json();

        // Check the actual response.
        if (
            !response.ok ||
            (result.success !== true && result.success !== 'true')
        ) {
            throw new Error(
                result.message || 'The email service could not accept your enquiry.'
            );
        }

        // Successful submission.
        status.textContent =
            'Thank you! Your enquiry has been submitted successfully. SAFWA will get back to you.';

        status.style.color = 'green';

        F.reset();

    } catch (error) {

        console.error('SAFWA contact form error:', error);

        status.textContent =
            'Sorry, your enquiry could not be sent. ' +
            error.message +
            ' Please try again or email safwatech026@gmail.com directly.';

        status.style.color = '#dc2626';

    } finally {

        sendButton.disabled = false;
        sendButton.textContent = originalText;

    }

});


/* =========================================
   SAFWA PROJECT CASE STUDY SYSTEM
   Portfolio-style project navigation
========================================= */

const SAFWA_PROJECTS = {

    "el-jameel": {
        title: "EL-JAMEEL",

        category: "E-commerce & Web Development",

        status: "Completed",

        summary:
            "An e-commerce platform developed for an assorted textiles business, providing an online storefront for product discovery and shopping.",

        image: "assets/el-jameel-screenshot.webp",

        problem:
            "An assorted textiles business needed an online presence and a digital storefront where customers could explore products and interact with the business online.",

        solution:
            "A full-stack e-commerce website covering product browsing, category organisation, online shopping, customer interactions and administrative product management. The frontend was integrated with the backend.",

        features: [
            "Product catalogue and listings",
            "Category-based browsing and product search",
            "Customer registration with email verification",
            "Login, account management and password reset",
            "Shopping cart and favourites",
            "Order-related functionality",
            "Admin product management and image uploads",
            "Product view tracking and analytics",
            "Responsive interface for different screen sizes"
        ],

        technologies: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "Node.js",
            "Express.js",
            "PostgreSQL",
            "REST API"
        ],

        challenges: [
            "Limited funding and development resources.",
            "Integrating the frontend, backend, database and authentication.",
            "Building product and customer management functionality."
        ],

        learned: [
            "PostgreSQL database design and integration",
            "Connecting frontend interfaces to backend APIs",
            "Backend development with Node.js and Express",
            "Authentication and session management",
            "Structuring an e-commerce application",
            "Debugging and integrating software components"
        ],

        demo: "https://eljameel.onrender.com",

        repository: "https://github.com/Abdul-Namiji/eljameel"
    },


    "safwa-locator": {
        title: "SAFWA LOCATOR",

        category: "Mobile Application & Personal Safety",

        status: "Under active development",

        summary:
            "A personal safety and location-sharing mobile application designed to help people stay connected with trusted individuals.",

        image: "assets/safwa-locator-screenshot.webp",

        problem:
            "People need reliable ways to stay connected with trusted individuals, coordinate with groups and access safety-related features in everyday situations.",

        solution:
            "SAFWA LOCATOR is being developed as a mobile application with location-sharing, group functionality and emergency features such as SOS.",

        features: [
            "User authentication and login",
            "Main application interface and user dashboard",
            "SOS emergency feature",
            "Group creation and group functionality",
            "Group location sharing",
            "Location-related backend integration"
        ],

        technologies: [
            "React Native",
            "Expo",
            "TypeScript",
            "JavaScript",
            "Node.js",
            "Express.js",
            "PostgreSQL",
            "REST API",
            "Location and device integrations"
        ],

        challenges: [
            "Funding and access to development resources",
            "Device permissions and location-service integration",
            "Backend and frontend connectivity",
            "Authentication and session reliability",
            "Building dependable location sharing",
            "Testing safety-related functionality responsibly"
        ],

        learned: [
            "TypeScript and React Native",
            "Mobile application architecture",
            "Backend integration and API communication",
            "Authentication implementation",
            "Location-based application development",
            "Debugging across mobile and backend environments"
        ],

        progress:
            "Development is ongoing. Backend integration, device permissions, testing and reliability improvements are still being worked on.",

        demo: "",
        repository: ""
    }

};


/* ---------- HTML escaping ---------- */

function safwaEscape(value) {

    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[char]));

}


/* ---------- Render project details ---------- */

function safwaRenderProject(project) {

    const container = document.getElementById(
        "project-detail-content"
    );

    if (!container) return;

    const makeList = items => `
        <ul>
            ${items.map(item => `
                <li>${safwaEscape(item)}</li>
            `).join("")}
        </ul>
    `;

    const makeTags = items => `
        <div class="project-case-tags">
            ${items.map(item => `
                <span>${safwaEscape(item)}</span>
            `).join("")}
        </div>
    `;

    const demo = project.demo
        ? `
            <a class="btn p"
               href="${safwaEscape(project.demo)}"
               target="_blank"
               rel="noopener noreferrer">
                Visit live project ↗
            </a>
        `
        : "";

    const repository = project.repository
        ? `
            <a class="btn"
               href="${safwaEscape(project.repository)}"
               target="_blank"
               rel="noopener noreferrer">
                View source code ↗
            </a>
        `
        : "";

    const progress = project.progress
        ? `
            <article class="project-case-block">
                <h2>Development Progress</h2>
                <p>${safwaEscape(project.progress)}</p>
            </article>
        `
        : "";

    container.innerHTML = `

        <div class="project-case">

            <div class="project-case-hero">

                <img
                    class="project-case-image"
                    src="${safwaEscape(project.image)}"
                    alt="${safwaEscape(project.title)} project screenshot"
                >

                <div class="project-case-copy">

                    <div class="project-case-category">
                        ${safwaEscape(project.category)}
                    </div>

                    <h1>
                        ${safwaEscape(project.title)}
                    </h1>

                    <p class="project-case-summary">
                        ${safwaEscape(project.summary)}
                    </p>

                    <span class="project-case-status">
                        ${safwaEscape(project.status)}
                    </span>

                    <div class="project-case-actions">
                        ${demo}
                        ${repository}
                    </div>

                </div>

            </div>


            <div class="project-case-grid">

                <article class="project-case-block">
                    <h2>Project Overview</h2>
                    <p>${safwaEscape(project.summary)}</p>
                </article>

                <article class="project-case-block">
                    <h2>The Challenge</h2>
                    <p>${safwaEscape(project.problem)}</p>
                </article>

                <article class="project-case-block">
                    <h2>Our Solution</h2>
                    <p>${safwaEscape(project.solution)}</p>
                </article>

                <article class="project-case-block">
                    <h2>Key Features</h2>
                    ${makeList(project.features)}
                </article>

                <article class="project-case-block">
                    <h2>Technologies Used</h2>
                    ${makeTags(project.technologies)}
                </article>

                <article class="project-case-block">
                    <h2>Challenges Encountered</h2>
                    ${makeList(project.challenges)}
                </article>

                <article class="project-case-block">
                    <h2>What We Learned</h2>
                    ${makeList(project.learned)}
                </article>

                ${progress}

            </div>

        </div>

    `;

}


/* ---------- Project navigation ---------- */

const SAFWA_ORIGINAL_TITLE = document.title;

function safwaHandleProjectNavigation() {

    const hash = decodeURIComponent(
        window.location.hash.slice(1)
    );

    const projectId = hash.startsWith("project-")
        ? hash.substring("project-".length)
        : "";

    const project = SAFWA_PROJECTS[projectId];

    const detailPage = document.getElementById(
        "project-detail"
    );

    if (!detailPage) return;

    if (project) {

        document.body.classList.add("project-open");

        detailPage.hidden = false;

        safwaRenderProject(project);

        document.title =
            project.title +
            " | SAFWA Technology & Digital Holdings";

        window.scrollTo({
            top: 0,
            behavior: "instant"
        });

        return;

    }

    // Return to the main website.
    document.body.classList.remove("project-open");

    detailPage.hidden = true;

    document.title = SAFWA_ORIGINAL_TITLE;

}

// Support browser back and forward navigation.
window.addEventListener(
    "hashchange",
    safwaHandleProjectNavigation
);

// Support direct links and page refresh.
safwaHandleProjectNavigation();
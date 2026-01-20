// ============================
// LINKS (keep private until approval)
// ============================
const ENROLL_LINK = "https://forms.gle/jib6muNMoSffisrt8";        // Tech + Non-tech Google Form (single form)
const GAME_ARENA_LINK = "https://game-arena-2026.netlify.app/";    // Tournament + Game Arena (same website)

document.getElementById("enrollBtn").href = ENROLL_LINK;
document.getElementById("navEnrollBtn").href = ENROLL_LINK;

document.getElementById("arenaBtn").href = GAME_ARENA_LINK;
document.getElementById("navArenaBtn").href = GAME_ARENA_LINK;

document.getElementById("arenaVisitBtn").href = GAME_ARENA_LINK;

// Social placeholders
document.getElementById("instaLink").href = "https://www.instagram.com/sltietrajkot/";
document.getElementById("fbLink").href = "https://www.facebook.com/sltiet/";

// placeholder alerts
document.getElementById("enrollBtn").addEventListener("click", (e)=>{
  if(ENROLL_LINK === "#"){
    e.preventDefault();
    alert("Registration link will be updated after approval.");
  }
});

document.getElementById("arenaBtn").addEventListener("click", (e)=>{
  if(GAME_ARENA_LINK === "#"){
    e.preventDefault();
    alert("Game Arena / Tournament website link will be updated after approval.");
  }
});

// ============================
// PRELOADER
// ============================
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  preloader.classList.add("hide");
  setTimeout(()=> preloader.style.display = "none", 450);
});

// ============================
// COUNTDOWN TIMER
// ============================
const targetDate = new Date("2026-02-06T09:00:00");

function updateCountdown() {
  const now = new Date();
  const diff = targetDate - now;

  const note = document.getElementById("countdownNote");

  if (diff <= 0) {
    document.getElementById("days").textContent = "00";
    document.getElementById("hours").textContent = "00";
    document.getElementById("minutes").textContent = "00";
    document.getElementById("seconds").textContent = "00";
    note.textContent = "Event Started!";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");

  note.textContent = "Countdown to Gurutvakarshan ’26";
}

setInterval(updateCountdown, 1000);
updateCountdown();

// ============================
// EVENT DATA (Tech from your photo + Non-tech placeholders)
// ============================
const techTicketText = "Tech Ticket (₹50/person)";
const nonTechTicketText = "Non-Tech Ticket (₹50/person)";
const regText = "Online (UPI/QR) + Offline (Campus Desk)";
const ticketExpiryText = "Ticket expires after completing all 5 events.";

const techEvents = [
  {
    name: "Robo Race",
    brief: "Robot racing challenge with speed and control.",
    desc: "Robo Race is a robotics-based event where participants compete using robots to complete a track in minimum time.",
    rules: "Follow track instructions. Any damage/foul play leads to disqualification. Final decision by coordinators.",
    team: "Solo (1 Participant)",
    duration: "On the spot (time based)",
    fees: "Included in Tech Ticket",
    ticket: techTicketText,
    reg: regText + " | " + ticketExpiryText
  },
  {
    name: "Tech Quiz",
    brief: "Answer technical questions & puzzles under time pressure.",
    desc: "Participants solve technical questions and puzzles based on time limits.",
    rules: "Phones are not allowed. Played solo. Discussion is not allowed.",
    team: "Solo",
    duration: "Questions: 30 sec | Puzzle: 2 min",
    fees: "Included in Tech Ticket",
    ticket: techTicketText,
    reg: regText + " | " + ticketExpiryText
  },
  {
    name: "Digital Art War (Skill)",
    brief: "Create posters/designs using tools like Canva or Adobe.",
    desc: "Participants create a digital poster/design using Canva/Adobe or similar apps on given time.",
    rules: "Theme will be provided. Only original work allowed. No copied designs.",
    team: "Solo",
    duration: "On the spot",
    fees: "Included in Tech Ticket",
    ticket: techTicketText,
    reg: regText + " | " + ticketExpiryText
  },
  {
    name: "Chat Box AI",
    brief: "Build a website with ChatGPT guidance and show working output.",
    desc: "Participants build a website using ChatGPT guidance. It must work properly in VS Code with all functions running.",
    rules: "Website must be functional. Must run on VS Code. Final evaluation by coordinators.",
    team: "Solo / Team",
    duration: "On the spot",
    fees: "Included in Tech Ticket",
    ticket: techTicketText,
    reg: regText + " | " + ticketExpiryText
  },
  {
    name: "Team Work",
    brief: "Two unknown participants are paired to build one website in given time.",
    desc: "In this teamwork challenge, two unknown participants will be paired together on the spot. One participant will handle coding and the other will handle graphics/design. With proper communication and coordination, both partners must create one complete website within the given time.",
    rules: "Pairing will be done on the spot (random). Participants must cooperate. Both coding + graphics are compulsory. Final judgment by coordinators.",
    team: "2 Participants (Random Partner Pairing)",
    duration: "On the spot",
    fees: "Included in Tech Ticket",
    ticket: techTicketText,
    reg: regText + " | " + ticketExpiryText
  }
  
];

const nonTechEvents = [
  {
    name: "Live Painting",
    brief: "Paint live and express creativity on the spot.",
    desc: "Participants create artwork live based on the theme provided.",
    rules: "Theme will be announced. Maintain discipline. Final decision by coordinators.",
    team: "Solo",
    duration: "On the spot",
    fees: "Included in Non-Tech Ticket",
    ticket: nonTechTicketText,
    reg: regText + " | " + ticketExpiryText
  },
  {
    name: "Speed Skill",
    brief: "Fast-paced skill games with exciting tasks.",
    desc: "Quick skill rounds with speed and accuracy challenges.",
    rules: "Time-based scoring. No cheating. Follow coordinators’ instructions.",
    team: "Solo",
    duration: "On the spot",
    fees: "Included in Non-Tech Ticket",
    ticket: nonTechTicketText,
    reg: regText + " | " + ticketExpiryText
  },
  {
    name: "Squid Game",
    brief: "Elimination-style mini challenges and fun tasks.",
    desc: "A series of mini-games inspired by elimination format. Win rounds to qualify.",
    rules: "No cheating. Follow rules strictly. Coordinator decision final.",
    team: "Solo",
    duration: "On the spot",
    fees: "Included in Non-Tech Ticket",
    ticket: nonTechTicketText,
    reg: regText + " | " + ticketExpiryText
  },
  {
    name: "Box Cricket",
    brief: "Box cricket with fixed overs and match format.",
    desc: "Mini cricket style match inside a defined box area with fixed overs.",
    rules: "Fixed overs. Fair play rules apply. Coordinator decision final.",
    team: "Team (as per coordinator)",
    duration: "On the spot",
    fees: "Included in Non-Tech Ticket",
    ticket: nonTechTicketText,
    reg: regText + " | " + ticketExpiryText
  },
  {
    name: "LAN Game",
    brief: "Competitive LAN gaming event (included in Non-Tech ticket).",
    desc: "LAN gaming where participants compete in matches. Game details announced on the spot.",
    rules: "No unfair practices. Follow match rules and schedule.",
    team: "Solo / Squad (depends on game)",
    duration: "On the spot",
    fees: "Included in Non-Tech Ticket",
    ticket: nonTechTicketText,
    reg: regText + " | " + ticketExpiryText
  }
];

// ============================
// RENDER EVENT CARDS
// ============================
function renderEvents(containerId, events, pillText) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";

  events.forEach((ev, index) => {
    const col = document.createElement("div");
    col.className = "col-12 col-md-6 col-lg-4 reveal";

    col.innerHTML = `
      <div class="event-card">
        <div class="d-flex justify-content-between align-items-start">
          <div>
            <h5 class="fw-bold mb-1">${ev.name}</h5>
            <p class="text-muted mb-3">${ev.brief}</p>
          </div>
          <span class="pill">${pillText}</span>
        </div>

        <button class="btn btn-primary w-100" onclick="openEventModal('${containerId}', ${index})">
          More Details
        </button>
      </div>
    `;
    container.appendChild(col);
  });
}

renderEvents("techEvents", techEvents, "Tech");
renderEvents("nonTechEvents", nonTechEvents, "Non-Tech");

// ============================
// MODAL LOGIC
// ============================
const modal = new bootstrap.Modal(document.getElementById("eventModal"));

function openEventModal(type, index) {
  const data = (type === "techEvents") ? techEvents[index] : nonTechEvents[index];

  document.getElementById("modalTitle").textContent = data.name;
  document.getElementById("modalDesc").textContent = data.desc;
  document.getElementById("modalRules").textContent = data.rules;
  document.getElementById("modalTeam").textContent = data.team;
  document.getElementById("modalDuration").textContent = data.duration;
  document.getElementById("modalFees").textContent = data.fees;
  document.getElementById("modalTicket").textContent = data.ticket;
  document.getElementById("modalReg").textContent = data.reg;

  modal.show();
}

// ============================
// SUBTLE REVEAL ANIMATIONS (Intersection Observer)
// ============================
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if(entry.isIntersecting){
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// ============================
// BACK TO TOP
// ============================
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if(window.scrollY > 450){
    backToTop.style.display = "flex";
  } else {
    backToTop.style.display = "none";
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

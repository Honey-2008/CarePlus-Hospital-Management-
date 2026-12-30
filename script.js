const moduleData = {
  patient: {
    title: "Patient Management",
    html: `<form class="demo-form" data-demo-form>
      <div class="field"><label for="patientName">Patient name</label><input id="patientName" required placeholder="Enter patient name"></div>
      <div class="field"><label for="patientAge">Age</label><input id="patientAge" type="number" min="1" max="120" required placeholder="Age"></div>
      <div class="field"><label for="patientEmail">Email</label><input id="patientEmail" type="email" required placeholder="name@example.com"></div>
      <div class="field"><label for="patientPhone">Phone</label><input id="patientPhone" type="tel" required placeholder="Phone number"></div>
      <div class="field full"><label for="patientNote">Reason for visit (optional)</label><textarea id="patientNote" placeholder="Enter a short note"></textarea></div>
      <button class="submit-btn" type="submit">Preview registration</button>
    </form>`
  },
  doctor: {
    title: "Doctor Management",
    html: `<div class="info-list">
      <div class="info-item"><strong>Dr. Asha Kumar</strong>General Medicine · Sample availability: Monday to Friday</div>
      <div class="info-item"><strong>Dr. Ravi Teja</strong>Cardiology · Sample availability: Tuesday and Thursday</div>
      <div class="info-item"><strong>Dr. Meena Rao</strong>Dermatology · Sample availability: Monday, Wednesday and Friday</div>
    </div><p class="small-note">These are fictional sample entries for the project demo, not real doctors or live schedules.</p>`
  },
  admin: {
    title: "Admin Management",
    html: `<form class="demo-form" data-demo-form>
      <div class="field"><label for="adminUser">Admin username</label><input id="adminUser" required placeholder="Enter demo username"></div>
      <div class="field"><label for="adminRole">Admin role</label><select id="adminRole"><option>Hospital administrator</option><option>Reception administrator</option></select></div>
      <div class="field full"><label for="adminTask">Demo management task</label><select id="adminTask"><option>Add doctor record</option><option>Review patient list</option><option>Review appointment requests</option><option>Update blood-bank information</option></select></div>
      <button class="submit-btn" type="submit">Preview admin request</button>
    </form><p class="small-note">Real admin access must use secure authentication and role-based permissions.</p>`
  },
  appointment: {
    title: "Appointment Booking",
    html: `<form class="demo-form" data-demo-form>
      <div class="field"><label for="bookingName">Patient name</label><input id="bookingName" required placeholder="Enter your name"></div>
      <div class="field"><label for="bookingDoctor">Choose doctor</label><select id="bookingDoctor"><option>Dr. Asha Kumar — General Medicine</option><option>Dr. Ravi Teja — Cardiology</option><option>Dr. Meena Rao — Dermatology</option></select></div>
      <div class="field"><label for="bookingDate">Preferred date</label><input id="bookingDate" type="date" required></div>
      <div class="field"><label for="bookingTime">Preferred time</label><select id="bookingTime"><option>10:00 AM</option><option>11:00 AM</option><option>12:00 PM</option><option>2:00 PM</option><option>3:00 PM</option></select></div>
      <button class="submit-btn" type="submit">Preview appointment request</button>
    </form>`
  },
  blood: {
    title: "Blood Bank Management",
    html: `<p>Example stock display for interface testing only. It is not live inventory and must not be used to make medical decisions.</p>
      <div class="info-list">
      <div class="info-item"><strong>A+ · Sample status</strong>Contact authorized blood-bank staff to verify availability.</div>
      <div class="info-item"><strong>B+ · Sample status</strong>Contact authorized blood-bank staff to verify availability.</div>
      <div class="info-item"><strong>O− · Sample status</strong>Contact authorized blood-bank staff to verify availability.</div>
      </div>
      <form class="demo-form" data-demo-form>
      <div class="field"><label for="bloodGroup">Blood group requested</label><select id="bloodGroup"><option>A+</option><option>A−</option><option>B+</option><option>B−</option><option>AB+</option><option>AB−</option><option>O+</option><option>O−</option></select></div>
      <div class="field"><label for="bloodUnits">Units requested (demo)</label><input id="bloodUnits" type="number" min="1" max="10" required value="1"></div>
      <button class="submit-btn" type="submit">Preview enquiry</button></form>`
  },
  medical: {
    title: "Medical Report Terminology Explainer",
    html: `<p>Search these sample terms to see a simple educational meaning. This tool does not interpret an individual's report.</p>
      <form class="demo-form" id="termForm">
      <div class="field full"><label for="termSearch">Medical term</label><input id="termSearch" list="termOptions" placeholder="Example: Hemoglobin" required><datalist id="termOptions"><option value="Hemoglobin"><option value="Blood pressure"><option value="Glucose"><option value="Platelets"></datalist></div>
      <button class="submit-btn" type="submit">Explain term</button></form>
      <div class="info-item" id="termResult" aria-live="polite">Enter a term and select Explain term.</div>
      <p class="small-note">For personal reports, ask a qualified healthcare professional to explain the result and its significance.</p>`
  }
};

const workspace = document.getElementById("workspace");
const workspaceTitle = document.getElementById("workspaceTitle");
const moduleContent = document.getElementById("moduleContent");
const moduleMessage = document.getElementById("moduleMessage");

document.querySelectorAll(".open-module").forEach(button => {
  button.addEventListener("click", () => {
    const module = moduleData[button.dataset.module];
    workspaceTitle.textContent = module.title;
    moduleContent.innerHTML = module.html;
    moduleMessage.textContent = "";
    workspace.hidden = false;
    workspace.scrollIntoView({behavior: "smooth", block: "start"});
    attachModuleHandlers();
  });
});

document.getElementById("closeWorkspace").addEventListener("click", () => {
  workspace.hidden = true;
  moduleMessage.textContent = "";
});

function attachModuleHandlers() {
  const demoForm = moduleContent.querySelector("[data-demo-form]");
  if (demoForm) {
    demoForm.addEventListener("submit", event => {
      event.preventDefault();
      moduleMessage.textContent = "Demo submitted successfully on this page. No information was sent or saved.";
    });
  }

  const termForm = document.getElementById("termForm");
  if (termForm) {
    termForm.addEventListener("submit", event => {
      event.preventDefault();
      const term = document.getElementById("termSearch").value.trim().toLowerCase();
      const meanings = {
        "hemoglobin": "Hemoglobin is a protein in red blood cells that carries oxygen.",
        "blood pressure": "Blood pressure describes the force of blood pushing against artery walls.",
        "glucose": "Glucose is a type of sugar that the body uses as an important source of energy.",
        "platelets": "Platelets are small parts of blood that help the body form clots."
      };
      document.getElementById("termResult").textContent =
        meanings[term] || "This sample dictionary does not contain that term. Please ask a qualified healthcare professional for an explanation.";
    });
  }
}

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("show");
  menuToggle.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("show");
  menuToggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

/* ===== Fiber Academy · Mentor prototype · data =====
   Same 9-week Reimagined New Hire Training plan as the Trainee and Instructor portals.
   Mentor: Rob Castillo · field mentor, Dallas. One mentor ↔ one trainee at a time.          */
const TODAY = new Date(2026, 10, 10); /* Tue, Nov 10 2026 */
/* values that come from Admin configuration in the real portal */
const CONFIG = { formsPerWeek: 3, editDays: 1, scaleMax: 5 };
const HOLIDAYS = { "2026-09-07": "Labor Day", "2026-11-26": "Thanksgiving", "2026-11-27": "Day after Thanksgiving", "2026-12-24": "Christmas Eve", "2026-12-25": "Christmas Day" };
function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
function buildPlan(start) { const out = []; let c = new Date(start); for (let i = 0; i < 45; i++) { while (c.getDay() === 0 || c.getDay() === 6 || HOLIDAYS[iso(c)]) c = new Date(c.getFullYear(), c.getMonth(), c.getDate() + 1); out.push(new Date(c)); c = new Date(c.getFullYear(), c.getMonth(), c.getDate() + 1); } return out; }
/* field weeks of the program and which days the trainee is out with the mentor */
const FIELD_WEEKS = [
  { wk: 3, title: "Field Mentor Dispatch", days: [1, 2, 3, 5], other: { 4: "Safety Competency Check (in class)" } },
  { wk: 6, title: "Dispatch & Field Mentor Ride", days: [2, 3, 5], other: { 1: "Vehicle, tools & supplies (in class)", 4: "Ride review (in class)" } },
  { wk: 8, title: "Leading Installs", days: [1, 2, 3, 5], other: { 4: "Ride review (in class)" } },
  { wk: 9, title: "Working Independently", days: [1, 2, 3, 5], other: { 4: "Final ride review (in class)" } }
];
/* RIDE observation criteria — same list the Instructor sees */
const CRITERIA = [
  ["Safety & PPE on site", "PPE on, voltage test done, work area protected"],
  ["Customer greeting & professionalism", "Introduces self, explains the visit, respectful"],
  ["Drop placement", "Drop routed and secured to standard"],
  ["ONT install & activation", "ONT mounted, powered and activated"],
  ["Testing & documentation", "Tests run; job notes and photos complete"],
  ["Clean-up & site exit", "Site left clean; customer walked through"],
  ["Asks for help appropriately", "Asks at the right moments"],
  ["Time management", "Keeps to job time without cutting corners"]
];
const SHORT = ["Safety & PPE", "Customer", "Drop placement", "ONT install", "Testing & docs", "Clean-up", "Asks for help", "Time"];
const SCALE = ["Not observed yet", "Needs support", "Developing", "Meets standard", "Strong", "Excellent"];
const JOB_TYPES = ["New install", "Repair", "Drop replacement", "ONT swap", "Service upgrade"];
const CANCEL_REASONS = ["Trainee absent", "Mentor unavailable / on leave", "Severe weather", "Customer cancelled jobs", "Truck out of service", "Other"];
const ME = { name: "Rob Castillo", ini: "RC", uid: "rc4821", email: "rc4821@att.com", area: "Dallas · Field Operations" };
/* directory the mentor can search (state → city → cohort → trainee). Only name, ID, cohort and instructor are exposed. */
const DIRECTORY = [
  { state: "Texas", city: "Dallas", cohort: "Dallas · NH-26-09", cid: "FF-DAL-2612", start: new Date(2026, 8, 21), instructor: "Tomás Nguyen", trainees: [
    ["Dane Johnson", "dj7731", null], ["Tanya Brooks", "tb2210", "Dee Williams"], ["Marcus Lee", "ml5502", "Sam Patel"], ["Sofia Reyes", "TMP-DAL-00591", null], ["Kevin Park", "kp9930", "Ray Ortiz"], ["Aisha Khan", "ak1187", null] ] },
  { state: "Texas", city: "Dallas", cohort: "Dallas · NH-26-11", cid: "FF-DAL-2611", start: new Date(2026, 10, 2), instructor: "Tomás Nguyen", trainees: [
    ["Luis Ortega", "TMP-DAL-00612", null], ["Mei Chen", "TMP-DAL-00613", null], ["Jordan Hayes", "jh4410", null] ] },
  { state: "Texas", city: "Houston", cohort: "Houston · NH-26-10", cid: "FF-HOU-2610", start: new Date(2026, 9, 9), instructor: "James Carter", trainees: [
    ["Priscilla Gomez", "pg3021", null], ["Andre Williams", "aw7718", "Ana Morales"], ["Hannah Patel", "hp0045", null] ] },
  { state: "Florida", city: "Miami", cohort: "Miami · NH-26-10", cid: "FF-MIA-2610", start: new Date(2026, 9, 12), instructor: "Aisha Bello", trainees: [
    ["Victor Nguyen", "vn2290", null], ["Brianna Scott", "TMP-MIA-00144", null] ] },
  { state: "Florida", city: "Orlando", cohort: "Orlando · NH-26-09", cid: "FF-ORL-2609", start: new Date(2026, 8, 14), instructor: "Ken Watanabe", trainees: [
    ["Omar Haddad", "oh5561", null], ["Emily Carter", "ec8812", "Luis Diaz"] ] }
];
/* seeded forms for the current pairing: [date, job type, job ref, ratings (0 = not observed), strengths, to work on, safety flag] */
const SEED_FORMS = [
  ["2026-10-05", "New install", "WO-58812", [3, 3, 2, 2, 3, 3, 4, 2], "Calm with the customer and asked good questions.", "Drop routing — slow down and check clearance before securing.", false],
  ["2026-10-06", "Repair", "WO-58907", [3, 4, 0, 2, 2, 3, 4, 2], "Good PPE habits from the start.", "Job notes were incomplete; take photos before closing.", false],
  ["2026-10-07", "New install", "WO-59011", [4, 3, 3, 3, 3, 4, 4, 3], "Clear improvement on drop placement.", "Read the LSBBT result out loud before activation.", false],
  ["2026-10-27", "New install", "WO-61240", [4, 4, 3, 3, 3, 4, 3, 3], "Led the customer conversation well.", "ONT mounting height — follow the standard.", false],
  ["2026-10-27", "Drop replacement", "WO-61255", [3, 4, 4, 0, 3, 4, 3, 3], "Neat, secure drop.", "Missed the voltage re-test after the lunch break.", true],
  ["2026-10-28", "Repair", "WO-61302", [4, 4, 3, 3, 4, 4, 4, 3], "Diagnosed the fault quickly.", "Keep the customer updated while testing.", false],
  ["2026-11-09", "New install", "WO-63118", [4, 5, 4, 4, 4, 4, 4, 4], "Ran the whole install with little help.", "Watch time on the closeout.", false]
];
const SEED_CANCEL = [["2026-10-30", "Severe weather", "Lightning — all aerial work stood down."]];
const DRAFT = ["2026-11-10", "Service upgrade", "", [5, 4, 0, 0, 0, 0, 0, 0], "", "", false];
/* earlier trainees (pairing ended at graduation) — read-only summaries */
const HISTORY = [
  { name: "Caleb Flores", cohort: "Dallas · NH-26-03", grad: "May 1, 2026", forms: 12, avgFirst: 2.6, avgLast: 4.1, paired: "Feb 9, 2026", fieldDays: 14, notHeld: 1, onTime: 92, safety: 1, strong: "Customer greeting", focus: "Time management" },
  { name: "Ivy Russell", cohort: "Dallas · NH-25-11", grad: "Jan 9, 2026", forms: 11, avgFirst: 2.9, avgLast: 3.9, paired: "Oct 13, 2025", fieldDays: 13, notHeld: 2, onTime: 82, safety: 0, strong: "Safety & PPE", focus: "Testing & documentation" }
];
const RESOURCES = [
  ["Field mentor guide", "guide", "How field weeks run, what to observe, how to give feedback"],
  ["RIDE criteria explained", "handout", "The 8 criteria with examples for each rating"],
  ["Ride day brief", "guide", "What the trainee has learned before each field week"],
  ["Ride-along safety reminders", "checklist", "Pre-ride card to go through with the trainee"],
  ["Giving useful feedback", "video", "6 min · how to write strengths and next steps"],
  ["Mentor training recap", "slides", "From the mentor training program"]
];

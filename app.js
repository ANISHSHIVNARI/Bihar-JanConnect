const form = document.querySelector("#grievance-form");
const description = document.querySelector("#description");
const count = document.querySelector("#char-count");
const results = document.querySelector("#results");

description.addEventListener("input", () => {
  count.textContent = description.value.length;
});

const departments = {
  "Water supply": "Local water supply authority / Public Health Engineering Department (PHED)",
  "Roads and streetlights": "Relevant urban local body or rural works authority",
  "Electricity": "Relevant electricity distribution company",
  "Education": "Relevant school authority or Education Department",
  "Health services": "Relevant government health facility or Health Department",
  "Pension and social welfare": "Relevant block office / Social Welfare Department",
  "Ration and PDS": "Local supply office / Food and Consumer Protection Department",
  "Other public service": "Department to be identified after reviewing the issue"
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const language = document.querySelector("#language-select").value;
  const district = document.querySelector("#district").value;
  const category = document.querySelector("#category").value;
  const issue = description.value.trim();
  const department = departments[category] || departments["Other public service"];
  const subject = language === "hi" ? "विषय: सार्वजनिक सेवा से संबंधित शिकायत" : "Subject: Request for attention to a public-service issue";
  const greeting = language === "hi" ? "महोदय/महोदया," : "Respected Sir/Madam,";
  const location = district ? (language === "hi" ? "जिला: " : "District: ") + district + "\n\n" : "";
  const body = language === "hi"
    ? location + "मैं आपका ध्यान निम्नलिखित समस्या की ओर आकर्षित करना चाहता/चाहती हूँ:\n\n" + issue + "\n\nकृपया मामले की जाँच कर उचित कार्रवाई करने की कृपा करें।\n\nधन्यवाद।"
    : location + "I would like to bring the following issue to your attention:\n\n" + issue + "\n\nI request you to kindly review the matter and guide me on the appropriate action.\n\nThank you.";
  const draft = subject + "\n\n" + greeting + "\n\n" + body;

  document.querySelector("#result-category").textContent = category;
  document.querySelector("#result-department").textContent = department;
  document.querySelector("#result-draft").textContent = draft;
  results.classList.remove("hidden");
  results.scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelector("#copy-draft").addEventListener("click", async () => {
  const text = document.querySelector("#result-draft").textContent;
  const button = document.querySelector("#copy-draft");
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = "Copied!";
  } catch {
    button.textContent = "Select and copy the draft";
  }
});

const requestForm = document.querySelector("#visit-request");
const requestStatus = document.querySelector("#request-status");

requestForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = new FormData(requestForm);
  const location = fields.get("location").trim();
  const question = fields.get("question").trim();
  requestStatus.hidden = true;

  if (!location || !question) {
    requestStatus.textContent = "Please enter the site location and what you’d like to see.";
    requestStatus.hidden = false;
    document.querySelector(!location ? "#site-location" : "#site-question").focus();
    return;
  }

  const message = [
    "Hi Eyes on the Ground, I’d like to request a site visit.",
    "",
    "Site location: " + location,
    "What I’d like to see: " + question,
  ].join("\n");

  window.location.assign("https://wa.me/254742399611?text=" + encodeURIComponent(message));
});

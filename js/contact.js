const enquiryForm = document.getElementById("enquiry-form");
const subjectField = document.getElementById("Contact-Form-Subject");
const requestedSubject = new URLSearchParams(window.location.search).get("subject");

if (requestedSubject && Array.from(subjectField.options).some(option => option.value === requestedSubject)) {
  subjectField.value = requestedSubject;
}

enquiryForm.addEventListener("submit", event => {
  event.preventDefault();

  const fields = new FormData(enquiryForm);
  for (const [name, value] of fields) {
    if (!value.trim()) {
      const field = enquiryForm.elements.namedItem(name);
      field.setCustomValidity("Please complete this field.");
      field.reportValidity();
      field.setCustomValidity("");
      return;
    }
  }

  const draft = [
    "Hello Pro Serve Academy,",
    subjectField.selectedOptions[0].text,
    "",
    "Name: " + fields.get("name").trim(),
    "Email: " + fields.get("email").trim(),
    "Phone: " + fields.get("phone").trim(),
    "",
    fields.get("message").trim()
  ].join("\n");

  const chat = new URL(enquiryForm.action);
  chat.searchParams.set("text", draft);
  window.location.assign(chat.href);
});

enquiryForm.hidden = false;
document.getElementById("direct-whatsapp").hidden = true;

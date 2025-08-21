const form = document.querySelector("form");

const name = document.getElementById("name");
const email = document.getElementById("email");
const message = document.getElementById("message");
const privacyPolicy = document.getElementById("consent");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log("User Data: ", {
    "Name: ": name.value,
    "Email: ": email.value,
    "Message: ": message.value,
    "Consent: ": privacyPolicy.value,
  });
});

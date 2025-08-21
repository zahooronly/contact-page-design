const body = document.body;

const form = document.querySelector("form");

const name = document.getElementById("name");
const email = document.getElementById("email");
const message = document.getElementById("message");
const privacyPolicy = document.getElementById("consent");

console.log("CLG");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const userData = {
    userName: name.value,
    userEmail: email.value,
    userMessage: message.value,
    userConsent: privacyPolicy.value,
  };
  console.log("User Data: ", {
    "Name: ": userData.userName,
    "Email: ": userData.userEmail,
    "Message: ": userData.userMessage,
    "Consent: ": userData.userConsent,
  });
});

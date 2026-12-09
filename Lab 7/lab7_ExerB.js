// 5. Select all 4 required form fields, progress bar, and status message
const fields = document.querySelectorAll(".track-field");
const progressBar = document.getElementById("progressBar");
const progressStatus = document.getElementById("progressStatus");

// Function to recalculate progress whenever any field changes
function updateProgress() {
  let filledCount = 0;

  // Count how many fields currently have non-empty values
  fields.forEach(function (field) {
    if (field.value.trim() !== "") {
      filledCount++;
    }
  });

  // Each of the 4 fields adds 25%
  const percentage = filledCount * 25;
  progressBar.style.width = percentage + "%";
  progressBar.textContent = percentage + "%";

  // Display "Ready to submit!" at 100%, otherwise clear the message
  if (percentage === 100) {
    progressStatus.textContent = "Ready to submit!";
  } else {
    progressStatus.textContent = "";
  }
}

// Listen for both typing ("input") and dropdown changes ("change")
fields.forEach(function (field) {
  field.addEventListener("input", updateProgress);
  field.addEventListener("change", updateProgress);
});

// Coach Contact button interaction
document.getElementById("contactCoach").addEventListener("click", function () {
  alert("Contact Coach Aiman at coach.mikael@kampusfit.edu.my");
});

// Form submission confirmation
document.getElementById("signupForm").addEventListener("submit", function (event) {
  event.preventDefault();
  alert("Thank you for joining KampusFit Club! Your membership application has been received.");
});

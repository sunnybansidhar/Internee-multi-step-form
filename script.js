const formSteps = document.querySelectorAll(".form-step");
const nextBtns = document.querySelectorAll(".next-btn");
const prevBtns = document.querySelectorAll(".prev-btn");
const progress = document.querySelector(".progress");
const steps = document.querySelectorAll(".step");
const form = document.getElementById("multiStepForm");
let currentStep = 0;

// Load saved data
const savedData = JSON.parse(localStorage.getItem("formData")) || {};
for (let key in savedData) {
  const input = document.getElementById(key);
  if (input) input.value = savedData[key];
}

// Update progress bar
function updateProgress() {
  steps.forEach((step, index) => {
    step.classList.toggle("active", index <= currentStep);
  });
  progress.style.width = (currentStep / (steps.length - 1)) * 100 + "%";
}

// Show step
function showStep() {
  formSteps.forEach((step, index) => {
    step.classList.toggle("active", index === currentStep);
  });
  updateProgress();
}

// Save progress
form.addEventListener("input", () => {
  const data = {};
  form.querySelectorAll("input").forEach(input => {
    data[input.id] = input.value;
  });
  localStorage.setItem("formData", JSON.stringify(data));
});

// Next Step
nextBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const inputs = formSteps[currentStep].querySelectorAll("input[required]");
    let valid = true;
    inputs.forEach(input => {
      if (!input.value.trim()) {
        input.style.borderColor = "red";
        valid = false;
      } else {
        input.style.borderColor = "#ccc";
      }
    });
    if (valid) {
      currentStep++;
      showStep();
      if (currentStep === formSteps.length - 1) {
        const summary = document.getElementById("summary");
        summary.innerHTML = `
          <p><strong>Name:</strong> ${document.getElementById("name").value}</p>
          <p><strong>Email:</strong> ${document.getElementById("email").value}</p>
          <p><strong>Address:</strong> ${document.getElementById("address").value}</p>
          <p><strong>City:</strong> ${document.getElementById("city").value}</p>
        `;
      }
    }
  });
});

// Previous Step
prevBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    currentStep--;
    showStep();
  });
});

// Submit
form.addEventListener("submit", e => {
  e.preventDefault();
  alert("Form Submitted Successfully!");
  localStorage.removeItem("formData");
  form.reset();
  currentStep = 0;
  showStep();
});

showStep();

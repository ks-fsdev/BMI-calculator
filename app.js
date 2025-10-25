const heightInput = document.getElementById("input1");
const weightInput = document.getElementById("input2");
const labelM = document.getElementById("labelM");
const labelKg = document.getElementById("labelKg");

heightInput.addEventListener("focus", () => {
  labelM.classList.add("text-violet-700", "font-bold");
});

weightInput.addEventListener("focus", () => {
  labelKg.classList.add("text-violet-700", "font-bold");
});

heightInput.addEventListener("blur", () => {
  labelM.classList.remove("text-violet-700", "font-bold");
});

weightInput.addEventListener("blur", () => {
  labelKg.classList.remove("text-violet-700", "font-bold");
});

function calculate() {
  document.getElementById("resultDiv").classList.remove("hidden");

  bmi = (weightInput.value / (heightInput.value * heightInput.value)).toFixed(1);
  document.getElementById("resultDisplay").innerText = bmi;

  const resultStatement = document.getElementById("resultStatement");

  if (bmi < 18.5) {
    resultStatement.innerText = "You are underweight. Look for a gym.";
  } else if (bmi >= 18.5 && bmi <= 29.9) {
    resultStatement.innerText = "Your weight is normal.";
  } else if (bmi >= 30 && bmi <= 29.9) {
    resultStatement.innerText = "You are obese. Look for a gym.";
  } else if (bmi >= 35) {
    resultStatement.innerText =
      "You are severely obese. Look for a gym urgently.";
  }
}

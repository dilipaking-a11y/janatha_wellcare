/* LOGIN */
function login(){
fetch("http://localhost:3000/login",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({
username:u.value,
password:p.value,
role:role.value
})
})
.then(r=>r.json())
.then(d=>{
if(d.success){
localStorage.setItem("user",u.value);
localStorage.setItem("role",role.value);
location.href = role.value + ".html";
}else msg.innerText="Invalid login";
});
}

/* SAVE USER HEALTH */
function saveHealth(){
fetch("http://localhost:3000/health",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({
username:localStorage.getItem("user"),
name:name.value,
age:age.value,
height:height.value,
weight:weight.value,
issue:issue.value,
goal:goal.value
})
})
.then(r=>r.json())
.then(()=>msg.innerText="Health details saved");
}

/* LOAD USER CARE PLAN */
if(location.pathname.includes("user.html")){
fetch("http://localhost:3000/plan/"+localStorage.getItem("user"))
.then(r=>r.json())
.then(d=>{
plans.innerHTML = d.map(p=>`
<li>
<b>Diet:</b> ${p.diet}<br>
<b>Workout:</b> ${p.workout}<br>
<b>Nutrition:</b> ${p.nutrition}<br>
<b>Advice:</b> ${p.advice}
</li>`).join("");
});
}

 // -------- SPECIALIST PANEL LOGIC --------
let allUsers = [];

document.addEventListener("DOMContentLoaded", () => {
  if (!location.href.includes("specialist.html")) return;

  const usersSelect = document.getElementById("users");

  if (!usersSelect) {
    console.error("Users dropdown not found");
    return;
  }

  fetch("http://localhost:3000/users")
    .then(res => res.json())
    .then(data => {
      console.log("Users loaded:", data);

      usersSelect.innerHTML = `<option value="">-- Select User --</option>`;
      allUsers = data;

      if (data.length === 0) {
        alert("No users registered yet");
        return;
      }

      data.forEach(u => {
        const opt = document.createElement("option");
        opt.value = u.username;
        opt.textContent =
          (u.name || u.username) + " - " + (u.issue || "No issue");
        usersSelect.appendChild(opt);
      });
    })
    .catch(err => {
      console.error("Fetch failed:", err);
      alert("Backend not reachable");
    });
});


function showDetails() {
  const usersSelect = document.getElementById("users");
  const detailsDiv = document.getElementById("userDetails");

  if (!usersSelect || !detailsDiv) {
    console.warn("User select or details div not found");
    return;
  }

  const selectedUsername = usersSelect.value;
  if (!selectedUsername) {
    detailsDiv.innerHTML = "";
    return;
  }

  const selectedUser = allUsers.find(u => u.username === selectedUsername);
  if (!selectedUser) return;

  detailsDiv.innerHTML = `
    <b>Name:</b> ${selectedUser.name || "N/A"}<br>
    <b>Age:</b> ${selectedUser.age || "-"}<br>
    <b>Height:</b> ${selectedUser.height || "-"} cm<br>
    <b>Weight:</b> ${selectedUser.weight || "-"} kg<br>
    <b>Issue:</b> ${selectedUser.issue || "-"}<br>
    <b>Goal:</b> ${selectedUser.goal || "-"}
  `;
}
function goNext() {
  // ensure data is saved before moving
  saveHealth();
  setTimeout(() => {
    window.location.href = "specialist.html";
  }, 500);
}
function generateAI() {
  const usersSelect = document.getElementById("users");

  if (!usersSelect || !usersSelect.value) {
    alert("Please select a user first");
    return;
  }

  const selectedUser = allUsers.find(
    u => u.username === usersSelect.value
  );

  if (!selectedUser || !selectedUser.issue) {
    alert("User health issue not found");
    return;
  }

  const issue = selectedUser.issue.toLowerCase();

  let diet = "";
  let workout = "";
  let nutrition = "";
  let advice = "";

  // 🔹 WEIGHT RELATED
  if (issue.includes("weight gain")) {
    diet = "Eat 5–6 meals daily with rice, milk, nuts, bananas.";
    workout = "Strength training 4 days/week with progressive overload.";
    nutrition = "High-protein foods like eggs, paneer, pulses.";
    advice = "Avoid skipping meals and sleep 7–8 hours daily.";
  } 
  else if (issue.includes("weight loss") || issue.includes("obesity")) {
    diet = "Low-calorie balanced diet with vegetables and fruits.";
    workout = "Cardio exercises for 30–45 minutes daily.";
    nutrition = "Reduce sugar, fried foods, and processed items.";
    advice = "Maintain consistency and avoid late-night eating.";
  }

  // 🔹 PAIN RELATED
  else if (issue.includes("pain") || issue.includes("back") || issue.includes("knee") || issue.includes("joint")) {
    diet = "Anti-inflammatory foods like turmeric, fruits, and vegetables.";
    workout = "Physiotherapy stretches and low-impact exercises.";
    nutrition = "Calcium, Vitamin D, and Omega-3 rich foods.";
    advice = "Avoid heavy lifting and maintain correct posture.";
  }

  // 🔹 HEADACHE / MIGRAINE
  else if (issue.includes("head") || issue.includes("migraine")) {
    diet = "Light meals, avoid caffeine and junk foods.";
    workout = "Relaxation exercises and light stretching.";
    nutrition = "Magnesium-rich foods and hydration.";
    advice = "Reduce screen time and manage stress.";
  }

  // 🔹 DIABETES / SUGAR
  else if (issue.includes("diabetes") || issue.includes("sugar")) {
    diet = "Low glycemic index foods, whole grains, vegetables.";
    workout = "Daily walking and light aerobic exercises.";
    nutrition = "Avoid sugar, sweets, and refined carbs.";
    advice = "Monitor blood sugar regularly.";
  }

  // 🔹 BLOOD PRESSURE
  else if (issue.includes("bp") || issue.includes("pressure")) {
    diet = "Low salt diet with fruits and vegetables.";
    workout = "Yoga, walking, and breathing exercises.";
    nutrition = "Potassium-rich foods like bananas.";
    advice = "Reduce stress and check BP regularly.";
  }

  // 🔹 FEVER / COLD / VIRAL
  else if (issue.includes("fever") || issue.includes("cold") || issue.includes("cough") || issue.includes("viral")) {
    diet = "Light, warm foods like soup and porridge.";
    workout = "Complete rest and gentle movement.";
    nutrition = "Vitamin C rich foods and fluids.";
    advice = "Take rest and consult doctor if fever persists.";
  }

  // 🔹 GENERAL / UNKNOWN ISSUES (IMPORTANT)
  else {
    diet = "Balanced diet with fruits, vegetables, and proteins.";
    workout = "Moderate daily physical activity like walking.";
    nutrition = "Stay hydrated and eat fresh home-cooked food.";
    advice = "Consult a healthcare professional for accurate diagnosis.";
  }

  // 🔹 Populate fields
  document.getElementById("diet").innerText = diet;
  document.getElementById("workout").innerText = workout;
  document.getElementById("nutrition").innerText = nutrition;
  document.getElementById("advice").innerText = advice;

}

function register() {
  const username = document.getElementById("u").value;
  const password = document.getElementById("p").value;
  const msg = document.getElementById("msg");

  if (!username || !password) {
    msg.innerText = "Please enter username and password";
    return;
  }

  fetch("http://localhost:3000/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      msg.innerText = "Registration successful. Please login.";
    } else {
      msg.innerText = data.message || "Registration failed";
    }
  })
  .catch(err => {
    console.error(err);
    msg.innerText = "Backend not reachable";
  });
}
function submitPlan() {
  const plan = {
    diet: document.getElementById("diet").innerText,
    workout: document.getElementById("workout").innerText,
    nutrition: document.getElementById("nutrition").innerText,
    advice: document.getElementById("advice").innerText
  };

  // Save care plan for user
  localStorage.setItem("carePlan", JSON.stringify(plan));

  alert("Care plan saved successfully!");
}
function loadCarePlan() {
  const plan = JSON.parse(localStorage.getItem("carePlan"));

  if (!plan) return;

  document.getElementById("diet").innerText = plan.diet || "—";
  document.getElementById("workout").innerText = plan.workout || "—";
  document.getElementById("nutrition").innerText = plan.nutrition || "—";
  document.getElementById("advice").innerText = plan.advice || "—";
}

// Auto-load when user dashboard opens
if (window.location.pathname.includes("user.html")) {
  loadCarePlan();
}
function goCarePlan() {
  window.location.href = "careplan.html";
}
function loadCarePlan() {
  const plan = JSON.parse(localStorage.getItem("carePlan"));
  if (!plan) return;

  document.getElementById("diet").innerText = plan.diet || "—";
  document.getElementById("workout").innerText = plan.workout || "—";
  document.getElementById("nutrition").innerText = plan.nutrition || "—";
  document.getElementById("advice").innerText = plan.advice || "—";
}

function goBack() {
  window.location.href = "user.html";
}

// Auto-load when care plan page opens
if (window.location.pathname.includes("careplan.html")) {
  loadCarePlan();
}
function goCarePlan() {
  window.location.href = "careplan.html";
}

const database = {
  "fever": "Paracetamol",
  "cold": "Antihistamine (Cetirizine)",
  "headache": "Ibuprofen",
  "cough": "Dextromethorphan Syrup",
  "stomach pain": "Antacid",
  "diabetes": "Metformin",
  "hypertension": "Amlodipine"
};
function recommendMedicine() {
  let disease = document.getElementById("disease").value.toLowerCase().trim();
  let result = document.getElementById("result");
  if (disease in database) {
    result.innerHTML = "Recommended Medicine: <span style='color:green'>" + database[disease] + "</span>";
  } else {
    result.innerHTML = "<span style='color:red'>No recommendation found.</span>";
  }
}
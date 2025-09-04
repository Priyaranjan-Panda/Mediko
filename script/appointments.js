// Sample hospital data
const hospitals = [
    {name:"ASG Eye Hospital ",location: "Bhubaneswar",speciality:"Eye"},
    {name:"L V prasad Eye Hospital ",location: "Bhubaneswar",speciality:"Eye"},
    { name: "CARE Hospital", location: "Bhubaneswar", speciality: "Multispeciality" },
    { name: "SUM Hospital", location: "Bhubaneswar", speciality: "Multispeciality" },
    { name: "Hi-Tech Hospital", location: "Bhubaneswar", speciality: "Multispeciality" },
    { name: "Dr Gargi Singh Thakur ", location: "Bhubaneswar", speciality: "Medicini Spciallist" },
    { name: "Apollo Hospital", location: "Bhubaneswar", speciality: "Multispeciality" },
    { name: "Bagchi Sri Shankara Cancer  Hospital", location: "Bhubaneswar", speciality: "Cancer" },
    { name: "Odisha Comprehensive Cancer  Hospital", location: "Bhubaneswar", speciality: "Cancer" },
    { name: "Sanjibani Cancer  Hospital", location: "Bhubaneswar", speciality: "Cancer" },
    { name: "Bagchi Sri Shankara Cancer  Hospital", location: "Bhubaneswar", speciality: "Cancer" },
    { name: "Dr.Ramya Ranjan Behera", location: "Bhubaneswar", speciality: "Surgery Internal medical" },
    { name: "Sunshine  Hospital", location: "Bhubaneswar", speciality: "Surgery Internal medical" },
    { name: "Dr pradeep Kumar Mishra", location: "Bhubaneswar", speciality: "Surgery Internal medical" },
    { name: "Dr Kanhu Charan Digal", location: "Bhubaneswar", speciality: "Pediatric" },
    { name: "Dr Kanhu Panda", location: "Bhubaneswar", speciality: "Pediatric" },
    { name: "MAMTA CHILD MEDICARE", location: "Bhubaneswar", speciality: "Pediatric" },
    { name: "KIDS Hospital", location: "Bhubaneswar", speciality: "Multispeciality" },
    { name: "Dr Lingaraj Nath", location: "Bhubaneswar", speciality: "Cardiology" },
    { name: "Cardio Care Center(Dr.J.K.Padhi)", location: "Bhubaneswar", speciality: "Cardiology" },
    { name: "Dr.Anupam jena Cardiologist", location: "Bhubaneswar", speciality: "Cardiology" },
    { name: "Dr.satyabrata Tripathy", location: "Bhubaneswar", speciality: "Dermatology" },
    { name: "The Skin Recovery Clinic,Dermatology", location: "Bhubaneswar", speciality: "Dermatology" },
    { name: "Dr Siddharth Shankar Sahoo.(AIIMS)", location: "Bhubaneswar", speciality: "Neurology" },
    { name: "Dr Soumaya Ranjan Pradhan", location: "Bhubaneswar", speciality: "Neurology" },
    { name: "SNAYU NEUROLOGY CLINIC", location: "Bhubaneswar", speciality: "Neurology" },
    { name: "Dr Sreya Banerjee,Dr Bhumika Mishra", location: "Bhubaneswar", speciality: "Psychiatry" },
    { name: "Dr Amrit pattojoshi's Psychiatry", location: "Bhubaneswar", speciality: "Psychiatry" },
    { name: "BHUBANESWAR NEURO-psychiatry", location: "Bhubaneswar", speciality: "Psychiatry" },
    { name: "Dr.Chinmaya Kumar Pani", location: "Bhubaneswar", speciality: "Oncology" },
    { name: "Dr.Swagatika Pradhan", location: "Bhubaneswar", speciality: "Oncology" },
    { name: "Dr Sanjaya Mishra", location: "Bhubaneswar", speciality: "Oncology" },
    {name:"Fakir Mohan Medikal College",location: "Balasore",speciality:"general"},
    {name:"Balasore Lions  Eye Hospital",location: "Balasore",speciality:"Eye"},
    {name:"Dr Jyoti Ranjan Mallick Eye Hospital",location: "Balasore",speciality:"Eye"},
    {name:"Bhadrak Hospital",location: "Bhadrak",speciality:"general"},
    {name:"Bhoomika Eye Hospital",location: "Bhadrak",speciality:"Eye"},
    {name:"Subham Eye Hospital",location: "Bhadrak",speciality:"Eye"},
    { name: "Dr Amiya Kumar Sahu", location: "Cuttack", speciality: "Medicini Spciallist" },
    { name: "Dr Sia Swaroop", location: "Cuttack", speciality: "Medicini Spciallist" },
    { name: "Dr GYANARANJAN PARIDA", location: "Cuttack", speciality: "Medicini Spciallist" },
    {name:"Dr Agarwale Eye Hospital ",location: "Cuttack",speciality:"Eye"},
    {name:"Apex Eye Care ",location: "Cuttack",speciality:"Eye"},
    { name: "NCG Panda Cancer  Hospital", location: "Cuttack", speciality: "Cancer" },
    { name: "Carcinova Cancer  Hospital", location: "Cuttack", speciality: "Cancer" },
    { name: "AHRCC Cancer  Hospital", location: "Cuttack", speciality: "Cancer" },
    { name: "Dr Manjulata Mahanta", location: "Cuttack", speciality: "Pediatric" },
    { name: "Newborn & Pediatric Health Center", location: "Cuttack", speciality: "Pediatric" },
    { name: "Dr Jyoti Prakash Sahooo", location: "Cuttack", speciality: "Pediatric" },
    { name: "Dr Son Pattnsik", location: "Cuttack", speciality: "Pediatric" },
    { name: "Dr Priyabrata Panda", location: "Cuttack", speciality: "Pediatric" },
    { name: "HeartMate Hospital", location: "Cuttack", speciality: "Cardiology" },
    { name: "Chitra Heart Hospital", location: "Cuttack", speciality: "Cardiology" },
    { name: "Dr.Biswaranjan Mishra", location: "Cuttack", speciality: "Cardiology" },
    { name: "Cadiology DEpt,SCB Medical", location: "Cuttack", speciality: "Cardiology" },
    { name: "Radiance Skin & Hair Clinic", location: "Cuttack", speciality: "Dermatology" },
    { name: "Jiva Ayurveda Clinic", location: "Cuttack", speciality: "Dermatology" },
    { name: "Dr Nupoor Nayak Dermatologist", location: "Cuttack", speciality: "Dermatology" },
    { name: "Rukmain Health Care", location: "Cuttack", speciality: "Neurology" },
    { name: "Dr.Nihar Ranjan Biswal", location: "Cuttack", speciality: "Neurology" },
    { name: "Dr.Sonalika Behera", location: "Cuttack", speciality: "Neurology" },
    { name: "Dr.Priyabrata Nayak", location: "Cuttack", speciality: "Neurology" },
    { name: "Dr.Rati Ranjan Sethy", location: "Cuttack", speciality: "Psychiatry" },
    { name: "Dr.Ashrumochan Sahoo", location: "Cuttack", speciality: "Psychiatry" },
    { name: "Dr Nihar Ranjan Rath", location: "Cuttack", speciality: "Psychiatry" },
    { name: "Dr Mihir Ranjan Nayak(psychiatrist)", location: "Cuttack", speciality: "Psychiatry" },
    { name: "DIVINE NEURO(Psychiatrist)", location: "Cuttack", speciality: "Psychiatry" },
    {name:"SHREEJA Hospital",location: "Cuttack",speciality:"Multispeciality"},
    {name:"South Point Hospital",location: "Cuttack",speciality:"General surgery"},
    {name:"Sadguru Hospital",location: "Cuttack",speciality:"Multispeciality"},
    {name:"Chanakay  Hospital",location: "Cuttack",speciality:"Anaesthesiology"},
    { name: "Apollo Hospital", location: "Bhubaneswar", speciality: "Multispeciality" },
    {name:"VIMSAR",location: "Sambalpur",speciality:"general"},
    {name:"MKCG Hospital",location: "Berhampur",speciality:"general"},
    {name:"AIIMS Bhubaneswar",location: "Bhubaneswar",speciality:"general"},
    {name:"KIMS Hospital",location: "Bhubaneswar",speciality:"general"},
    { name: "City Hospital", location: "New Delhi", speciality: "General" },
    { name: "Care & Cure Clinic", location: "Mumbai", speciality: "Cardiology" },
    { name: "HealthFirst Medical", location: "Bangalore", speciality: "Orthopedic" },
    { name: "Apollo Hospital", location: "Chennai", speciality: "Multispeciality" }
    ];
const hospitalList = document.getElementById("hospitalList");
const results = document.getElementById("results");
function displayHospitals(data) {
  hospitalList.innerHTML = "";
  data.forEach(h => {
    hospitalList.innerHTML += `
      <div class="card">
        <h3>${h.name}</h3>
        <p>📍 ${h.location}</p>
        <p>Speciality: ${h.speciality}</p>
        <button onclick="openPopup('${h.name}')">Book Appointment</button>
      </div>
    `;
  });
}
displayHospitals(hospitals);
function searchHospital() {
  let input = document.getElementById("searchInput").value.toLowerCase();
  let filtered = hospitals.filter(h => 
    h.name.toLowerCase().includes(input) || 
    h.location.toLowerCase().includes(input) || 
    h.speciality.toLowerCase().includes(input)
  );
  if (filtered.length > 0) {
    displayHospitals(filtered);
    results.innerHTML = `<b>${filtered.length}</b> result(s) found`;
  } else {
    hospitalList.innerHTML = "";
    results.innerHTML = "❌ No hospitals found";
  }
}
let selectedHospital = "";
function openPopup(hospital) {
  selectedHospital = hospital;
  document.getElementById("popupForm").style.display = "flex";
}
function closePopup() {
  document.getElementById("popupForm").style.display = "none";
}
function confirmBooking() {
  const name = document.getElementById("patientName").value;
  const date = document.getElementById("appointmentDate").value;
  if (name && date) {
    alert(`✅ Appointment booked at ${selectedHospital}\nName: ${name}\nDate: ${date}`);
    closePopup();
  } else {
    alert("⚠️ Please enter all details!");
  }
}
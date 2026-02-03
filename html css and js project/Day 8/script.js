const form = document.getElementById("profileForm");
const cardPreview = document.getElementById("cardPreview");
const profileList = document.getElementById("profileList");

let profiles = [];


const createCard = ({ name, department, year, skills, photo }) => `
  <div class="profile-card">
    <img src="${photo}" alt="${name}" />
    <h3>${name}</h3>
    <p><strong>Department:</strong> ${department}</p>
    <p><strong>Year:</strong> ${year}</p>
    <p><strong>Skills:</strong> ${skills}</p>
  </div>
`;

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const student = {
    name: form.name.value,
    department: form.department.value,
    year: form.year.value,
    skills: form.skills.value,
    photo: form.photo.value
  };

  profiles.push(student);
  cardPreview.innerHTML = createCard(student);
  renderProfileList();
  form.reset();
});


const renderProfileList = () => {
  profileList.innerHTML = "";
  profiles.forEach((profile, index) => {
    const li = document.createElement("li");
    li.textContent = profile.name;
    li.addEventListener("click", () => loadProfile(index));
    profileList.appendChild(li);
  });
};


const loadProfile = (index) => {
  const { name, department, year, skills, photo } = profiles[index];

  form.name.value = name;
  form.department.value = department;
  form.year.value = year;
  form.skills.value = skills;
  form.photo.value = photo;

  cardPreview.innerHTML = createCard(profiles[index]);
};
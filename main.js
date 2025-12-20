function createProjectCard(icon, repo, color, delay = 0) {
  const card = document.createElement("div");
  card.onclick = () => window.open(repo.html_url, "_blank");
  card.className = "project";
  card.style.borderColor = color;
  card.style.transition = "all .3s ease";
  card.style.color = color;
  // card.style.opacity = 0;

  const title = document.createElement("span");
  title.textContent = icon + repo.name;
  title.style.color = color;

  const desc = document.createElement("small");
    desc.style.marginLeft = "10px";
  desc.textContent = repo.description ?? "No description.";

  const text = document.createElement("div");
  text.className = "text";
  text.append(title, desc);

  card.appendChild(text);

  // setTimeout(() => (card.style.opacity = 1), delay);

  return card;
}

const localRepos = [
  {
    icon: "󱇧 ",
    name: "safe",
    html_url: "https://github.com/spelis/safe",
    stargazers_count: 6,
    forks_count: 0,
    language: "Python",
    description: "Command-driven shell-like Text editor written in Python",
  },
  {
    icon: " ",
    name: "vanta",
    html_url: "https://github.com/Spelis/vanta",
    stargazers_count: 2,
    forks_count: 0,
    language: "Rust",
    description: "CLI focused Minecraft launcher developed in Rust.",
  },
  {
    icon: "󰘧 ",
    name: "CForum",
    html_url: "",
    stargazers_count: 0,
    forks_count: 0,
    language: "C",
    description: "Simple text-based forum app with a custom web server in C",
  },
];

function loadLocalProjects(parentSelector) {
  const colors = [
    "red",
    "green",
    "yellow",
    "blue",
    "purple",
    "aqua",
    "bred",
    "bgreen",
    "byellow",
    "bblue",
    "bpurple",
    "baqua",
  ];
  const parent = document.querySelector(parentSelector);
  localRepos.forEach((repo, i) => {
    const color = `var(--${colors[i % colors.length]})`;
    const card = createProjectCard(repo.icon, repo, color, 100 * i);
    card.onclick = () => window.open(repo.html_url, "_blank");
    parent.appendChild(card);
  });
}

var href = window.location.pathname;
var dir = href.substring(0, href.lastIndexOf("/")) + "/";

function updateAge() {
  const specificDate = new Date("2010-05-11T22:50:00"); // Your birth date
  const currentDate = new Date();

  // Calculate age in years (with decimals)
  const age = (
    (currentDate - specificDate) /
    (1000 * 60 * 60 * 24 * 365.25)
  ).toFixed(15);

  // Calculate time remaining until the next birthday
  let nextBirthday = new Date(specificDate);
  nextBirthday.setFullYear(currentDate.getFullYear());
  if (currentDate > nextBirthday) {
    nextBirthday.setFullYear(currentDate.getFullYear() + 1);
  }

  const timeDiff = nextBirthday - currentDate;
  const daysLeft = Math.floor(timeDiff / (1000 * 60 * 60 * 24));

  // Display age in years
  document.getElementById("ageDisplay").textContent = `${age}`;

  // Set the title with the days remaining until the next birthday
  document.getElementById("ageDisplay").title = `${daysLeft} days left`;
}

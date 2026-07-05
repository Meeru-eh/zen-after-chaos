// =========================
// ZEN 3.0 FULL CLEAN JS
// =========================

document.body.style.transition = "opacity 0.7s ease";


// 🌙 Forest Gate
function enterZen() {
  document.body.style.opacity = "0";

  const hasAgreed = localStorage.getItem("zenAgreed");
  const zenName = localStorage.getItem("zenName");
  const treeType = localStorage.getItem("zenTreeType");

  setTimeout(() => {
    if (hasAgreed && zenName && treeType) {
      window.location.href = "./pages/reflection.html";
    } else if (hasAgreed && zenName && !treeType) {
      window.location.href = "./pages/tree-choice.html";
    } else {
      window.location.href = "./pages/about.html";
    }
  }, 700);
}


// 📖 About Zen → Agreement
function goToAgreement() {
  document.body.style.opacity = "0";

  setTimeout(() => {
    window.location.href = "./agreement.html";
  }, 700);
}


// 🤍 Agreement checkbox system
const agreementCheck = document.getElementById("agreementCheck");
const agreementContinue = document.getElementById("agreementContinue");

if (agreementCheck && agreementContinue) {
  agreementCheck.addEventListener("change", () => {
    agreementContinue.disabled = !agreementCheck.checked;
  });

  agreementContinue.addEventListener("click", () => {
    localStorage.setItem("zenAgreed", "true");

    document.body.style.opacity = "0";

    setTimeout(() => {
      window.location.href = "./place.html";
    }, 700);
  });
}


// 🌿 Save chosen Zen name
function saveZenName() {
  const nameInput = document.getElementById("zenNameInput");

  if (!nameInput) return;

  const chosenName = nameInput.value.trim();

  if (chosenName === "") {
    alert("Choose a name for your place first 🌿");
    return;
  }

  localStorage.setItem("zenName", chosenName);

  document.body.style.opacity = "0";

  setTimeout(() => {
    window.location.href = "./tree-choice.html";
  }, 700);
}


// 🌱 Choose tree type
function chooseTree(type) {
  const today = new Date().toDateString();

  localStorage.setItem("zenTreeType", type);
  localStorage.setItem("zenTreeReturns", "1");
  localStorage.setItem("zenLastReturnDate", today);
  localStorage.setItem("zenTreeJustChosen", "true");

  document.body.style.opacity = "0";

  setTimeout(() => {
    window.location.href = "./tree.html";
  }, 700);
}


// 🌳 Tree page → Reflection page
function continueFromTree() {
  document.body.style.opacity = "0";

  setTimeout(() => {
    window.location.href = "./reflection.html";
  }, 700);
}


// 🕊 Choose reflection type
function chooseReflection(type) {
  localStorage.setItem("zenReflectionType", type);

  document.body.style.opacity = "0";

  setTimeout(() => {
    window.location.href = "./emotions.html";
  }, 700);
}


// 🌸 Choose emotion
function chooseEmotion(emotion) {
  localStorage.setItem("zenEmotion", emotion);

  document.body.style.opacity = "0";

  setTimeout(() => {
    window.location.href = "./cabin.html";
  }, 700);
}


// 🪵 Reflection Cabin system
const cabinTitle = document.getElementById("cabinTitle");
const cabinSubtext = document.getElementById("cabinSubtext");
const firstCabinNote = document.getElementById("firstCabinNote");
const paperArea = document.getElementById("paperArea");
const reflectionInput = document.getElementById("reflectionInput");
const writeBtn = document.getElementById("writeBtn");
const finishBtn = document.getElementById("finishBtn");

if (cabinTitle && cabinSubtext && firstCabinNote) {
  const reflectionType = localStorage.getItem("zenReflectionType");
  const emotion = localStorage.getItem("zenEmotion");

  if (reflectionType === "quiet") {
    cabinTitle.textContent = "A quiet space for your thoughts.";

    cabinSubtext.textContent = emotion
      ? `You chose ${emotion}. You can write privately here.`
      : "You can write privately here.";

    firstCabinNote.textContent = "No replies. No pressure. Just your thoughts.";
  } else {
    cabinTitle.textContent = "A shared reflection.";

    cabinSubtext.textContent = emotion
      ? `You chose ${emotion}. Your words will be shared with your companion.`
      : "Your words will be shared with your companion.";

    firstCabinNote.textContent = "Write freely. Your companion can read and reply later.";
  }
}


// ✍️ Send/write message
if (writeBtn && reflectionInput && paperArea) {
  writeBtn.addEventListener("click", () => {
    const text = reflectionInput.value.trim();

    if (text === "") {
      return;
    }

    const userPaper = document.createElement("div");
    userPaper.classList.add("user-paper");
    userPaper.textContent = text;
    paperArea.appendChild(userPaper);

    const reflectionType = localStorage.getItem("zenReflectionType");

    if (reflectionType === "shared") {
      const savedMessages =
        JSON.parse(localStorage.getItem("zenSharedMessages")) || [];

      savedMessages.push({
        message: text,
        emotion: localStorage.getItem("zenEmotion"),
        name: localStorage.getItem("zenName"),
        time: new Date().toLocaleString()
      });

      localStorage.setItem("zenSharedMessages", JSON.stringify(savedMessages));
    }

    reflectionInput.value = "";
    paperArea.scrollTop = paperArea.scrollHeight;
  });
}


// 🌿 Finish reflection
if (finishBtn) {
  finishBtn.addEventListener("click", () => {
    document.body.style.opacity = "0";

    setTimeout(() => {
      window.location.href = "./ending.html";
    }, 700);
  });
}


// 🌿 Quiet Ending quote
const endingQuote = document.getElementById("endingQuote");

if (endingQuote) {
  const quotes = [
    "Growth is often quiet.",
    "You do not have to rush what needs time.",
    "Even a small pause can be a kind place to begin again.",
    "Some days, showing up gently is enough.",
    "Your roots are growing, even when you cannot see them."
  ];

  const today = new Date().getDate();
  const quoteIndex = today % quotes.length;

  endingQuote.textContent = quotes[quoteIndex];
}


// 🌳 Ending → Tree
function visitTree() {
  document.body.style.opacity = "0";

  setTimeout(() => {
    window.location.href = "./tree.html";
  }, 700);
}


// 🌿 Personal name display
const zenName = localStorage.getItem("zenName");

const reflectionGreeting = document.getElementById("reflectionGreeting");

if (reflectionGreeting && zenName) {
  reflectionGreeting.textContent = `How would you like to spend your time today, ${zenName}?`;
}

const treeTitle = document.getElementById("treeTitle");

if (treeTitle && zenName) {
  treeTitle.textContent = `${zenName}'s Tree`;
}


// 🌳 Track return to Zen
// Tree grows only when user opens Forest Gate on a new day.
if (document.body.classList.contains("forest-gate-page")) {
  const treeType = localStorage.getItem("zenTreeType");

  if (treeType) {
    const today = new Date().toDateString();

    let lastReturnDate = localStorage.getItem("zenLastReturnDate");
    let treeReturns = Number(localStorage.getItem("zenTreeReturns")) || 1;

    if (lastReturnDate !== today) {
      treeReturns += 1;

      localStorage.setItem("zenTreeReturns", treeReturns);
      localStorage.setItem("zenLastReturnDate", today);
    }
  }
}


// 🌳 Show Zen Tree on tree page
const zenTree = document.getElementById("zenTree");
const treeMessage = document.getElementById("treeMessage");

if (zenTree && treeMessage) {
  let treeReturns = Number(localStorage.getItem("zenTreeReturns")) || 1;
  const treeType = localStorage.getItem("zenTreeType") || "willow";

  document.body.classList.add(`tree-${treeType}`);

  if (treeReturns <= 1) {
    document.body.classList.add("seed-mode");
    document.body.classList.add("planting-seed");

    treeMessage.textContent =
      "Today, you planted a seed. Your tree will grow slowly each time you return.";
  } else {
    let treeScale = 0.18 + treeReturns * 0.012;

    if (treeScale > 1) {
      treeScale = 1;
    }

    zenTree.style.setProperty("--tree-scale", treeScale);

    if (treeReturns < 5) {
      treeMessage.textContent = "Your seed is beginning slowly.";
    } else if (treeReturns < 20) {
      treeMessage.textContent =
        "Growth is happening quietly, even when it is hard to notice.";
    } else if (treeReturns < 50) {
      treeMessage.textContent =
        "Your tree is learning the shape of this place.";
    } else if (treeReturns < 100) {
      treeMessage.textContent =
        "The clearing feels a little warmer when you return.";
    } else {
      treeMessage.textContent = "This place has grown with you.";
    }
  }

  if (treeReturns >= 10) {
    document.body.classList.add("show-stone");
  }

  if (treeReturns >= 25) {
    document.body.classList.add("show-flowers");
  }

  if (treeReturns >= 60) {
    document.body.classList.add("show-bench");
  }

  if (treeReturns >= 120) {
    document.body.classList.add("show-lantern");
  }

  if (treeReturns >= 220) {
    document.body.classList.add("show-stream");
  }
}


// 🕯 Companion dashboard messages
const sharedMessagesList = document.getElementById("sharedMessagesList");

if (sharedMessagesList) {
  const messages = JSON.parse(localStorage.getItem("zenSharedMessages")) || [];

  if (messages.length === 0) {
    sharedMessagesList.innerHTML = `
      <div class="shared-message">
        No shared reflections yet.
      </div>
    `;
  } else {
    messages.forEach((item) => {
      const messageBox = document.createElement("div");
      messageBox.classList.add("shared-message");

      messageBox.innerHTML = `
        <strong>Name:</strong> ${item.name || "Unknown"}<br>
        <strong>Emotion:</strong> ${item.emotion || "Not selected"}<br>
        <strong>Message:</strong><br>
        ${item.message}
        <small>${item.time}</small>
      `;

      sharedMessagesList.appendChild(messageBox);
    });
  }
}


// 🧹 Clear companion dashboard messages
function clearSharedMessages() {
  localStorage.removeItem("zenSharedMessages");
  location.reload();
}
// 🌱 After first planting animation, continue automatically
if (
  document.body.classList.contains("tree-page") &&
  localStorage.getItem("zenTreeJustChosen") === "true"
) {
  setTimeout(() => {
    localStorage.removeItem("zenTreeJustChosen");

    document.body.style.opacity = "0";

    setTimeout(() => {
      window.location.href = "./reflection.html";
    }, 700);
  }, 5200);
}

// 🌸 Floating Petals System
function createFloatingPetals() {
  const petalPages = [
    "forest-gate-page",
    "reflection-page",
    "emotions-page",
    "cabin-page",
    "tree-page",
    "ending-page"
  ];

  const shouldShowPetals = petalPages.some((pageClass) =>
    document.body.classList.contains(pageClass)
  );

  if (!shouldShowPetals) return;

  const petalLayer = document.createElement("div");
  petalLayer.classList.add("petal-layer");
  document.body.appendChild(petalLayer);

  for (let i = 0; i < 32; i++) {
    const petal = document.createElement("span");
    petal.classList.add("floating-petal");

    const size = 7 + Math.random() * 11;
    const sway = -90 + Math.random() * 180;
    const endSway = -90 + Math.random() * 180;
    const duration = 9 + Math.random() * 10;
    const delay = Math.random() * 8;

    petal.style.left = `${Math.random() * 100}%`;
    petal.style.setProperty("--petal-size", `${size}px`);
    petal.style.setProperty("--petal-sway", `${sway}px`);
    petal.style.setProperty("--petal-end", `${endSway}px`);
    petal.style.animationDuration = `${duration}s`;
    petal.style.animationDelay = `${delay}s`;
    petal.style.opacity = `${0.35 + Math.random() * 0.45}`;

    if (i % 3 === 0) {
      petal.classList.add("petal-pink");
    } else if (i % 3 === 1) {
      petal.classList.add("petal-cream");
    } else {
      petal.classList.add("petal-green");
    }

    petalLayer.appendChild(petal);
  }
}

createFloatingPetals();
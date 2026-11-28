const form = document.getElementById("coverLetterForm");
const generateButton = document.getElementById("generateButton");
const emptyState = document.getElementById("emptyState");
const loadingState = document.getElementById("loadingState");
const letterOutput = document.getElementById("letterOutput");
const coverLetterText = document.getElementById("coverLetterText");
const wordCount = document.getElementById("wordCount");
const copyButton = document.getElementById("copyButton");
const copyStatus = document.getElementById("copyStatus");

function generateCoverLetter({ candidateName, jobRole, companyName, keySkills }) {
  const skills = keySkills
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean);

  const skillsText = skills.length > 1
    ? `${skills.slice(0, -1).join(", ")} and ${skills[skills.length - 1]}`
    : skills[0];

  return `Dear Hiring Manager at ${companyName},

I am writing to express my interest in the ${jobRole} position at ${companyName}. My name is ${candidateName}, and I am excited about the opportunity to contribute my abilities to your team.

I have developed skills in ${skillsText}. I enjoy learning, solving problems, and applying my knowledge to create useful solutions. I believe these strengths, along with my willingness to grow and take on new challenges, would allow me to make a positive contribution in this role.

I am particularly interested in the opportunity to work with ${companyName} because it would allow me to apply my skills while continuing to develop professionally. I would welcome the chance to discuss how my background, enthusiasm, and abilities align with your team's needs.

Thank you for considering my application. I look forward to the possibility of speaking with you.

Sincerely,
${candidateName}`;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!form.reportValidity()) return;

  const formData = new FormData(form);
  const candidate = {
    candidateName: formData.get("candidateName").trim(),
    jobRole: formData.get("jobRole").trim(),
    companyName: formData.get("companyName").trim(),
    keySkills: formData.get("keySkills").trim()
  };

  if (!candidate.candidateName || !candidate.jobRole ||
      !candidate.companyName || !candidate.keySkills) {
    return;
  }

  emptyState.hidden = true;
  letterOutput.hidden = true;
  loadingState.hidden = false;
  generateButton.disabled = true;
  copyStatus.textContent = "";

  try {
    // Simulated delay to demonstrate the loading state in the MVP.
    await new Promise((resolve) => setTimeout(resolve, 900));

    const letter = generateCoverLetter(candidate);
    coverLetterText.textContent = letter;
    const words = letter.trim().split(/\s+/).length;
    wordCount.textContent = `${words} words`;

    loadingState.hidden = true;
    letterOutput.hidden = false;
  } catch (error) {
    loadingState.hidden = true;
    emptyState.hidden = false;
    copyStatus.textContent = "Something went wrong. Please try again.";
    console.error("Cover letter generation failed:", error);
  } finally {
    generateButton.disabled = false;
  }
});

copyButton.addEventListener("click", async () => {
  const textToCopy = coverLetterText.textContent;

  if (!textToCopy) return;

  try {
    await navigator.clipboard.writeText(textToCopy);
    copyStatus.textContent = "Cover letter copied to clipboard!";
    copyButton.innerHTML = "<span aria-hidden=\"true\">✓</span> Copied!";
  } catch (error) {
    const temporaryTextArea = document.createElement("textarea");
    temporaryTextArea.value = textToCopy;
    temporaryTextArea.style.position = "fixed";
    temporaryTextArea.style.opacity = "0";
    document.body.appendChild(temporaryTextArea);
    temporaryTextArea.select();

    const copied = document.execCommand("copy");
    temporaryTextArea.remove();

    copyStatus.textContent = copied
      ? "Cover letter copied to clipboard!"
      : "Copy failed. Please select and copy the text manually.";
    copyButton.innerHTML = copied
      ? "<span aria-hidden=\"true\">✓</span> Copied!"
      : "<span aria-hidden=\"true\">▢</span> Copy to clipboard";
  }
});

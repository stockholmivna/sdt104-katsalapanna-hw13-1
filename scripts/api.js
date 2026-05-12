async function fetchJson(filePath) {
  const response = await fetch(filePath);

  if (!response.ok) {
    throw new Error(`Failed to load ${filePath}. Status: ${response.status}`);
  }

  return response.json();
}

function showError(message) {
  const errorContainer = document.getElementById("errorContainer");

  if (!errorContainer) {
    return;
  }

  errorContainer.innerHTML = "";

  const errorBox = document.createElement("div");
  errorBox.className = "error-message";
  errorBox.textContent = message;

  errorContainer.appendChild(errorBox);
}
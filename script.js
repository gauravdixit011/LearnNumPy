const sidebar = document.getElementById("sidebar");
const sidebarToggle = document.getElementById("sidebarToggle");

if (window.Prism) Prism.highlightAll();

sidebarToggle.addEventListener("click", () => {
  const open = sidebar.classList.toggle("open");
  sidebarToggle.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".sidebar a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".sidebar a").forEach(item => item.classList.remove("active"));
    link.classList.add("active");
    sidebar.classList.remove("open");
    sidebarToggle.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll(".copy-btn").forEach(button => {
  button.addEventListener("click", async () => {
    const text = document.getElementById(button.dataset.copy).innerText;
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = "Copied!";
      setTimeout(() => button.textContent = "Copy code", 1400);
    } catch {
      button.textContent = "Copy unavailable";
    }
  });
});

const searchable = [...document.querySelectorAll(".sidebar a")].map(link => ({
  label: link.textContent,
  href: link.getAttribute("href")
}));
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) {
    searchResults.hidden = true;
    return;
  }
  const matches = searchable.filter(item => item.label.toLowerCase().includes(query)).slice(0, 8);
  searchResults.innerHTML = matches.map(item => `<a href="${item.href}">${item.label}</a>`).join("") ||
    "<span style='display:block;padding:8px;color:#64748b'>No tutorials found</span>";
  searchResults.hidden = false;
});
searchResults.addEventListener("click", () => searchResults.hidden = true);

let pyodidePromise;
async function getPyodide(output) {
  if (!window.loadPyodide) throw new Error("Pyodide could not be loaded. Check your internet connection.");
  if (!pyodidePromise) {
    output.textContent = "Loading Python and Pandasâ€¦";
    pyodidePromise = window.loadPyodide({
      indexURL: "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/"
    });
  }
  return pyodidePromise;
}

document.getElementById("runEditor").addEventListener("click", async () => {
  const code = document.getElementById("codeEditor").value;
  const output = document.getElementById("editorOutput");
  const runButton = document.getElementById("runEditor");
  runButton.disabled = true;
  output.textContent = "Starting Pythonâ€¦";

  try {
    const pyodide = await getPyodide(output);
    pyodide.runPython(`
import sys
from js import console
from pyodide.console import repr_shorten
`);
    pyodide.setStdout({ batched: text => {
      output.textContent += (output.textContent === "Loading Python and Pandasâ€¦" || output.textContent === "Starting Pythonâ€¦" ? "" : "\n") + text;
    }});
    pyodide.setStderr({ batched: text => {
      output.textContent += "\n" + text;
    }});
    output.textContent = "";
    await pyodide.runPythonAsync(code);
  } catch (error) {
    output.textContent = String(error);
  } finally {
    runButton.disabled = false;
  }
});


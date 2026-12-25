const topics = [
  ["intro","NumPy Introduction","NumPy provides fast N-dimensional arrays and numerical operations for scientific Python.","import numpy as np\nprint(np.__version__)\na = np.array([1, 2, 3])\nprint(a)",["ndarray is NumPy's core array object.","Arrays support vectorized operations.","NumPy is the foundation for many scientific Python libraries."]],
  ["install","Installation & Import","Install NumPy and import it with the conventional np alias.","# Terminal\npython -m pip install numpy\n\n# Python\nimport numpy as np\nprint(np.__version__)",["Use a virtual environment for project dependencies.","np is a convention, not a requirement.","Check the active interpreter if import fails."]],
  ["series","Creating Arrays","Create arrays from Python sequences or NumPy constructor functions.","import numpy as np\na = np.array([10, 20, 30])\nz = np.zeros((2, 3))\nprint(a)\nprint(z)",["np.array creates an ndarray.","shape describes array dimensions.","dtype controls the stored element type."]],
  ["dataframe","Array Attributes","Inspect an array's shape, dimensions, size, and data type.","import numpy as np\na = np.array([[1,2,3],[4,5,6]])\nprint(a.shape)\nprint(a.ndim)\nprint(a.size)\nprint(a.dtype)",["shape gives the length along each dimension.","ndim counts dimensions.","size counts all elements."]],
  ["indexing","Indexing","Select elements and groups using integer indexes.","import numpy as np\na = np.array([[10,20,30],[40,50,60]])\nprint(a[0, 1])\nprint(a[-1, -1])\nprint(a[:, 0])",["Indexes identify element positions.","Negative indexes count from the end.","A colon selects an entire axis slice."]],
  ["selection","Boolean Selection","Use boolean masks to select elements that satisfy conditions.","import numpy as np\na = np.array([8, 12, 15, 20])\nmask = a >= 12\nprint(mask)\nprint(a[mask])",["Boolean masks have one boolean per position.","A mask can select elements in an array.","Use parentheses for combined conditions."]],
  ["filtering","Where & Filters","where and masks implement conditional array filtering.","import numpy as np\na = np.array([1, 2, 3, 4])\nprint(np.where(a % 2 == 0, 'even', 'odd'))\nprint(a[a > 2])",["np.where selects values by condition.","Boolean masks filter axis elements.","Combined conditions use &, |, and ~."]],
  ["missing","Special Values","Handle NaN and infinity values explicitly.","import numpy as np\na = np.array([1.0, np.nan, 3.0])\nprint(np.isnan(a))\nprint(np.nan_to_num(a))\nprint(np.nanmean(a))",["np.isnan identifies NaN values.","NaN-aware functions ignore missing elements.","Check for infinities before numerical work."]],
  ["groupby","Binning & Reductions","Use reductions and binning to summarize array values.","import numpy as np\na = np.array([1, 2, 2, 5, 7])\nprint(a.mean())\nprint(np.sum(a))\nprint(np.bincount(a))",["Reductions summarize array values.","axis selects the reduction dimension.","np.bincount counts non-negative integer occurrences."]],
  ["merge","Stacking Arrays","Combine arrays with stacking and concatenation.","import numpy as np\na = np.array([1, 2])\nb = np.array([3, 4])\nprint(np.concatenate([a, b]))\nprint(np.vstack([a, b]))\nprint(np.hstack([a, b]))",["concatenate joins along an existing axis.","vstack adds rows.","hstack adds columns for 1-D arrays."]],
  ["join","Array Alignment","Vectorized operations combine arrays that follow broadcasting rules.","import numpy as np\na = np.array([[1],[2],[3]])\nb = np.array([10,20,30])\nprint(a + b)",["Broadcasting expands compatible dimensions.","Dimensions are compared from the right.","Equal or 1 dimensions can be compatible."]],
  ["concat","Concatenation","Join arrays along explicit axes.","import numpy as np\na = np.array([[1,2],[3,4]])\nb = np.array([[5,6],[7,8]])\nprint(np.concatenate([a,b], axis=0))\nprint(np.concatenate([a,b], axis=1))",["axis=0 joins rows.","axis=1 joins columns.","Non-joined dimensions must match."]],
  ["reshape","Reshape & Resizing","Change array shape without changing element count.","import numpy as np\na = np.arange(12)\nprint(a.reshape(3, 4))\nprint(a.reshape(2, 2, -1))",["reshape changes dimensions.","-1 infers a dimension size.","Element count must remain compatible."]],
  ["sort","Sorting","Sort arrays and obtain or apply their index order.","import numpy as np\na = np.array([4, 1, 3, 2])\nprint(np.sort(a))\nprint(np.argsort(a))\nprint(a[np.argsort(a)])",["np.sort returns a sorted copy.","argsort returns sort indexes.","axis controls sorting direction for higher-dimensional arrays."]],
  ["io","Array I/O","Save and load NumPy arrays in text or binary formats.","import numpy as np\na = np.array([[1,2],[3,4]])\nnp.save('array.npy', a)\nprint(np.load('array.npy'))\nnp.savetxt('array.txt', a)",["save and load use NumPy's .npy format.","savetxt and loadtxt handle text files.","Check separators and data types for text I/O."]],
  ["dates","Datetime Arrays","Create and operate on NumPy datetime and timedelta values.","import numpy as np\nd = np.array(['2026-01-01', '2026-01-03'], dtype='datetime64[D]')\nprint(d)\nprint(d[1] - d[0])",["datetime64 stores dates at a chosen unit.","timedelta64 represents duration.","Choose units appropriate to the data."]],
  ["strings","String Arrays","Use NumPy string and Unicode operations.","import numpy as np\na = np.array([' NumPy ', 'arrays'], dtype=str)\nprint(np.char.strip(a))\nprint(np.char.upper(a))",["np.char provides element-wise string operations.","NumPy string dtypes have fixed widths.","Truncation can occur for fixed-width assignment."]],
  ["categories","Unique & Counts","Identify unique values and frequencies.","import numpy as np\na = np.array(['high','low','high','medium'])\nvalues, counts = np.unique(a, return_counts=True)\nprint(values)\nprint(counts)",["unique returns distinct values.","return_counts provides frequencies.","The default unique result is sorted."]],
  ["apply","Vectorization & ufuncs","Prefer vectorized universal functions over Python element loops.","import numpy as np\na = np.arange(5)\nprint(np.square(a))\nprint(np.where(a > 2, a * 10, a))",["Ufuncs operate element-wise.","Vectorized code is usually faster and clearer.","frompyfunc supports custom scalar functions."]],
  ["plotting","Plotting Arrays","Use Matplotlib to visualize NumPy array data.","import numpy as np\nimport matplotlib.pyplot as plt\nx = np.linspace(0, 10, 100)\nplt.plot(x, np.sin(x))\nplt.show()",["Matplotlib renders array-based plots.","linspace creates evenly spaced values.","Call show to display the figure."]],
  ["performance","Performance Tips","Use appropriate dtypes, layouts, and vectorized operations.","import numpy as np\na = np.arange(1_000_000, dtype=np.int64)\nb = a * 2\nprint(b[:5])\nprint(a.nbytes)",["Vectorize numerical work.","Choose dtypes deliberately.","Profile before optimizing and check memory layout."]]
];

const escapeHtml = value => value.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const inPages = location.pathname.replace(/\\/g,"/").includes("/pages/");
const base = inPages ? "../" : "";
const topic = document.body.dataset.topic || "numpy";
const found = topics.find(([id]) => id === topic);
const sidebarLinks = topics.map(([id,title]) => `<a href="${base}pages/${id}.html">${title}</a>`).join("");
const nav = `
  <header class="topbar"><a class="brand" href="${base}index.html"><span>NumPy</span><b>Learn</b></a>
    <nav class="main-nav"><a href="${base}index.html">Tutorial</a><a href="${base}index.html#numpy-reference">Reference</a><a href="${base}pages/whats-new.html">What's New in NumPy</a><a href="${base}index.html#numpy-exercise">Exercise</a></nav>
  </header>
  <div class="search-row"><label class="search"><span>ÃƒÂ¢Ã…â€™Ã¢â‚¬Â¢</span><input id="topicSearch" type="search" placeholder="Search NumPy topicsÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦" autocomplete="off"></label></div>
  <div class="search-results" id="topicSearchResults" hidden></div>
  <aside class="sidebar" id="sidebar"><div class="sidebar-title">NUMPY TUTORIAL</div><a href="${base}index.html">NumPy HOME</a>${sidebarLinks}</aside>`;
const footer = `<footer class="topic-footer"><p>NumPy Learn Tutorial</p><a href="${base}index.html">Back to home ÃƒÂ¢Ã¢â‚¬Â Ã¢â‚¬Ëœ</a></footer>`;

function codeBlock(id, code) {
  return `<div class="topic-code"><div class="topic-code-head"><span>Python</span><button class="copy-topic-code" data-code="${id}">Copy code</button></div><pre><code class="language-python" id="code-${id}">${escapeHtml(code)}</code></pre></div>`;
}
function topicPage([id,title,description,code,points]) {
  return `${nav}<main class="topic"><section class="topic-hero"><div><span class="eyebrow">NUMPY TUTORIAL</span><h1>${title}</h1><p>${description}</p></div><div class="release-card"><div class="release-head"><span>Topic</span><b>${String(topics.findIndex(x => x[0] === id)+1).padStart(2,"0")} / ${topics.length}</b></div><small>Read, understand, then run the example.</small></div></section>
    <div class="topic-content"><section class="lesson-section"><h2>Overview</h2><p>${description} This page explains the idea, syntax, and important behavior you should remember.</p></section><section class="lesson-section"><h2>Example</h2>${codeBlock(id,code)}</section><section class="lesson-section"><h2>Key points</h2><ul>${points.map(p => `<li>${p}</li>`).join("")}</ul></section><section class="lesson-section"><h2>How to use it</h2><p>Run the example in the browser exercise. Change values, labels, or options and compare the result.</p><div class="topic-callout"><b>Watch out:</b> check index alignment, dtypes, duplicate labels, and missing values.</div></section></div></main>${footer}`;
}
function homePage() {
  return `${nav}<main class="topic" id="numpy-home"><section class="topic-hero"><div><span class="eyebrow">THE COMPLETE NUMPY GUIDE</span><h1>Learn NumPy</h1><p>Understand arrays, indexing, broadcasting, shape changes, numerical operations, and practical scientific Python workflows.</p></div><div class="release-card"><div class="release-head"><span>NumPy in practice</span><b>Python library</b></div><div class="code-preview"><pre><code class="language-python">import numpy as np
scores = np.array([72, 85, 91])
print(scores.mean())</code></pre></div></div></section>
    <div class="topic-content"><section class="lesson-section" id="numpy-reference"><h2>NumPy Tutorial Topics</h2><div class="topic-card-grid">${topics.map(([id,title]) => `<a href="${base}pages/${id}.html"><b>${title}</b><span>Open detailed lesson</span></a>`).join("")}</div></section><section class="lesson-section" id="numpy-exercise"><h2>Try NumPy yourself</h2><p>The browser runner loads Python and NumPy with Pyodide; first use needs internet access.</p><div class="topic-editor"><div class="topic-editor-head"><span>main.py</span><button id="runTopicEditor">Run</button></div><textarea id="topicCodeEditor">import numpy as np

scores = np.array([72, 85, 91])
print(scores)
print("Average:", scores.mean())</textarea></div><div class="topic-output" id="topicEditorOutput">Your output will appear here.</div></section></div></main>${footer}`;
}
function whatsNewPage() {
  return `${nav}<main class="topic"><section class="topic-hero"><div><span class="eyebrow">NUMPY RELEASE GUIDE</span><h1>What's New in NumPy</h1><p>Keep track of NumPy version changes and maintain compatibility.</p></div></section><div class="topic-content"><section class="lesson-section"><h2>Upgrade highlights</h2><ul><li>Review deprecations and API changes before upgrading.</li><li>Check supported Python versions and NumPy dependencies.</li><li>Test dtype, copy, and shape behavior on representative data.</li><li>Consult the NumPy release notes for the target version.</li></ul></section><section class="lesson-section"><h2>Upgrade checklist</h2><ol><li>Pin and test NumPy in an isolated environment.</li><li>Run tests and address deprecation warnings.</li><li>Review dtype and API changes in real workflows.</li></ol></section></div></main>${footer}`;
}

if (topic === "numpy") document.getElementById("topicApp").innerHTML = homePage();
else if (topic === "whats-new") document.getElementById("topicApp").innerHTML = whatsNewPage();
else if (found) document.getElementById("topicApp").innerHTML = topicPage(found);

document.querySelectorAll(".sidebar a").forEach(link => { if (location.pathname.endsWith(`${link.getAttribute("href").split("/").pop()}`)) link.classList.add("active"); });
if (window.Prism) Prism.highlightAll();

const searchInput = document.getElementById("topicSearch");
const searchResults = document.getElementById("topicSearchResults");
if (searchInput && searchResults) {
  let currentMatches = [];
  const updateSearchResults = () => {
    const query = searchInput.value.trim().toLowerCase();
    if (!query) { searchResults.hidden = true; searchResults.replaceChildren(); currentMatches = []; return; }
    currentMatches = topics.filter(([id,title]) => title.toLowerCase().includes(query) || id.toLowerCase().includes(query)).slice(0,8);
    searchResults.innerHTML = currentMatches.length ? currentMatches.map(([id,title]) => `<a href="${base}pages/${id}.html">${title}</a>`).join("") : "<span class=\"no-search-results\">No topics found</span>";
    searchResults.hidden = false;
  };
  searchInput.addEventListener("input", updateSearchResults);
  searchInput.addEventListener("search", updateSearchResults);
  searchInput.addEventListener("keydown", event => { if (event.key === "Enter" && currentMatches.length) { event.preventDefault(); window.location.href = `${base}pages/${currentMatches[0][0]}.html`; } });
  searchResults.addEventListener("click", event => { if (event.target.closest("a")) searchResults.hidden = true; });
  document.addEventListener("click", event => { if (!searchInput.contains(event.target) && !searchResults.contains(event.target)) searchResults.hidden = true; });
}

document.querySelectorAll(".copy-topic-code").forEach(button => button.addEventListener("click", async () => {
  const code = document.getElementById(`code-${button.dataset.code}`).innerText;
  try { await navigator.clipboard.writeText(code); button.textContent="Copied!"; } catch { button.textContent="Copy unavailable"; }
}));

let pyodidePromise;
const runButton = document.getElementById("runTopicEditor");
if (runButton) runButton.addEventListener("click", async () => {
  const output = document.getElementById("topicEditorOutput");
  const code = document.getElementById("topicCodeEditor").value;
  runButton.disabled = true; output.textContent = "Loading Python and NumPyÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦";
  try {
    if (!window.loadPyodide) throw new Error("Pyodide could not be loaded.");
    pyodidePromise ||= (async()=>{const p=await window.loadPyodide({indexURL:"https://cdn.jsdelivr.net/pyodide/v0.27.7/full/"}); await p.loadPackage("numpy"); return p;})();
    const pyodide = await pyodidePromise;
    pyodide.setStdout({batched:text=>{output.textContent = output.textContent==="Loading Python and NumPyÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦" ? text : output.textContent+"\n"+text;}});
    pyodide.setStderr({batched:text=>{output.textContent += "\n"+text;}});
    output.textContent = ""; await pyodide.runPythonAsync(code);
  } catch (error) { output.textContent = String(error); }
  finally { runButton.disabled=false; }
});

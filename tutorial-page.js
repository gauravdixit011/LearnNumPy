const topics = [
  ["intro","Pandas Introduction","Pandas provides labeled Series and DataFrame objects for fast, expressive tabular data analysis.","import pandas as pd\nprint(pd.__version__)\ndf = pd.DataFrame({\"name\": [\"Asha\", \"Ravi\"], \"score\": [88, 91]})\nprint(df)",["Series is a labeled one-dimensional object.","DataFrame is a labeled two-dimensional table.","Pandas commonly sits over NumPy arrays."]],
  ["install","Installation & Import","Install pandas and import it with the conventional pd alias.","# Terminal\npython -m pip install pandas\n\n# Python\nimport pandas as pd\nprint(pd.__version__) ",["Use a virtual environment for project dependencies.","pd is a convention, not a requirement.","Check the active interpreter when imports fail."]],
  ["series","Series","A Series is a one-dimensional collection with an index.","import pandas as pd\ns = pd.Series([10, 20, 30], index=[\"a\", \"b\", \"c\"])\nprint(s)\nprint(s[\"b\"], s.mean())",["Each Series has values and an index.","Indexes can be labels or integers.","A Series usually has one dtype."]],
  ["dataframe","DataFrames","A DataFrame stores labeled rows and columns.","import pandas as pd\ndf = pd.DataFrame({\"name\":[\"Asha\",\"Ravi\",\"Mei\"], \"score\":[88,91,95]})\nprint(df)\nprint(df.columns)\nprint(df.shape)",["Columns are Series-like objects.","Rows are identified by an index.","A column may be selected with df['name']."]],
  ["indexing","Indexing & Index","The Index stores row or column labels and controls alignment.","import pandas as pd\ndf = pd.DataFrame({\"v\":[10,20,30]}, index=[\"a\",\"b\",\"c\"])\nprint(df.index)\nprint(df.reindex([\"c\",\"a\",\"b\",\"d\"]))",["Index labels can be strings or integers.","reindex adds or removes index positions.","Resetting an index creates a column from labels."]],
  ["selection","Selecting Data","Use loc for label-based selection and iloc for position-based selection.","import pandas as pd\ndf = pd.DataFrame({\"x\":[1,2,3], \"y\":[10,20,30]}, index=[\"a\",\"b\",\"c\"])\nprint(df.loc[\"b\", \"x\"])\nprint(df.iloc[1:, [0,1]])\nprint(df[\"y\"])",["loc uses labels.","iloc uses integer positions.","Square brackets may refer to columns or filters."]],
  ["filtering","Filtering Rows","Boolean masks select rows matching conditions.","import pandas as pd\ndf = pd.DataFrame({\"name\":[\"Asha\",\"Ravi\",\"Mei\"], \"score\":[88,91,95]})\nmask = df[\"score\"] >= 90\nprint(df[mask])\nprint(df[(df[\"score\"] >= 90) & (df[\"name\"] != \"Ravi\")])",["Build masks with column comparisons.","Combine masks with & or |.","Put each comparison in parentheses."]],
  ["missing","Missing Data","Pandas represents missing values and provides methods to inspect or fill them.","import pandas as pd\nimport numpy as np\ndf = pd.DataFrame({\"a\":[1, np.nan, 3], \"b\":[4,5,None]})\nprint(df.isna())\nprint(df.fillna(0))\nprint(df.dropna())",["isna and notna identify missing values.","dropna removes rows or columns.","fillna replaces missing values."]],
  ["groupby","GroupBy","Split data into groups, apply operations, and combine the results.","import pandas as pd\ndf = pd.DataFrame({\"team\":[\"A\",\"A\",\"B\",\"B\"], \"score\":[8,10,7,9]})\nprint(df.groupby(\"team\")[\"score\"].mean())\nprint(df.groupby(\"team\").agg({\"score\":[\"mean\",\"max\"]}))",["The group key defines groups.","Aggregate, transform, or filter results.","Named aggregations improve readable output."]],
  ["merge","Merge","Merge relational tables using shared key columns.","import pandas as pd\nstudents = pd.DataFrame({\"id\":[1,2], \"name\":[\"Asha\",\"Ravi\"]})\nscores = pd.DataFrame({\"id\":[1,2,3], \"score\":[88,91,95]})\nprint(pd.merge(students, scores, on=\"id\", how=\"left\"))",["Merge is similar to a database join.","Specify keys and join type.","Check for duplicate keys and row inflation."]],
  ["join","Join","Join combines tables using indexes or explicitly supplied keys.","import pandas as pd\nleft = pd.DataFrame({\"x\":[1,2]}, index=[\"a\",\"b\"])\nright = pd.DataFrame({\"y\":[10,20]}, index=[\"a\",\"c\"])\nprint(left.join(right, how=\"outer\"))",["join defaults to an index join.","how controls unmatched rows.","Merge is often clearer for column keys."]],
  ["concat","Concatenate","Concatenate tables vertically or horizontally.","import pandas as pd\none = pd.DataFrame({\"a\":[1,2]})\ntwo = pd.DataFrame({\"a\":[3,4]})\nprint(pd.concat([one, two], ignore_index=True))\nprint(pd.concat([one, two], axis=1))",["axis=0 appends rows.","axis=1 appends columns.","ignore_index replaces the resulting index."]],
  ["reshape","Reshape","Pivot and stack data to change table layout.","import pandas as pd\ndf = pd.DataFrame({\"team\":[\"A\",\"A\",\"B\"], \"year\":[2025,2026,2025], \"score\":[8,9,7]})\nprint(df.pivot(index=\"team\", columns=\"year\", values=\"score\"))\nprint(df.pivot(index=\"team\", columns=\"year\", values=\"score\").stack())",["pivot expects unique index-column combinations.","pivot_table supports aggregation.","melt converts wide data to long form."]],
  ["sort","Sorting","Sort rows by labels or values.","import pandas as pd\ndf = pd.DataFrame({\"name\":[\"Ravi\",\"Asha\",\"Mei\"], \"score\":[91,88,95]})\nprint(df.sort_values(\"score\", ascending=False))\nprint(df.sort_index())",["sort_values sorts column values.","sort_index sorts labels.","na_position controls missing-value placement."]],
  ["io","Reading & Writing","Read and write common formats such as CSV and Excel.","import pandas as pd\ndf = pd.DataFrame({\"name\":[\"Asha\",\"Ravi\"], \"score\":[88,91]})\ndf.to_csv(\"scores.csv\", index=False)\nprint(pd.read_csv(\"scores.csv\"))",["read_csv and to_csv handle CSV.","Many formats need optional packages.","Always inspect dtypes after loading."]],
  ["dates","Dates & Times","Parse date columns and use datetime properties.","import pandas as pd\ndf = pd.DataFrame({\"date\":[\"2026-01-01\",\"2026-01-03\"]})\ndf[\"date\"] = pd.to_datetime(df[\"date\"])\nprint(df)\nprint(df[\"date\"].dt.month)",["to_datetime parses dates.","dt exposes datetime properties.","Use timezone-aware data deliberately."]],
  ["strings","String Methods","String methods are available through the str accessor.","import pandas as pd\ns = pd.Series([\" Asha \", \"ravi\", None])\nprint(s.str.strip().str.title())\nprint(s.str.len())",["str methods operate element-wise.","Methods follow missing values.","Use regex carefully and test patterns."]],
  ["categories","Categorical Data","Categorical dtype stores repeated labels efficiently and supports an order.","import pandas as pd\ns = pd.Series([\"high\",\"low\",\"medium\",\"high\"], dtype=\"category\")\nprint(s)\nprint(s.cat.categories)\nprint(s.cat.codes)",["Categories are distinct labels.","Category order may differ from label order.","Conversions can add, remove, or rename categories."]],
  ["apply","Apply & Transform","Apply custom functions across rows or columns.","import pandas as pd\ndf = pd.DataFrame({\"score\":[88,91,95]})\nprint(df[\"score\"].apply(lambda x: \"pass\" if x >= 90 else \"review\"))\nprint(df.transform(lambda col: col / 10))",["apply runs functions on axes or elements.","Vectorized operations are usually faster.","transform should preserve the input shape."]],
  ["plotting","Plotting","Pandas provides convenience plotting on top of matplotlib.","import pandas as pd\ndf = pd.DataFrame({\"month\":[\"Jan\",\"Feb\",\"Mar\"], \"sales\":[10,15,13]})\nprint(df.plot(x=\"month\", y=\"sales\", kind=\"line\"))",["Kind selects a chart type.","Plotting may require optional libraries.","Inspect data before relying on a chart."]],
  ["performance","Performance Tips","Use vectorization, appropriate dtypes, and targeted operations.","import pandas as pd\ndf = pd.DataFrame({\"x\": range(100000), \"y\": range(100000)})\ndf[\"z\"] = df[\"x\"] + df[\"y\"]\nprint(df[\"z\"].head())",["Avoid Python loops for column arithmetic.","Profile before optimizing.","Review memory and dtype choices for large data."]]
];

const escapeHtml = value => value.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const inPages = location.pathname.replace(/\\/g,"/").includes("/pages/");
const base = inPages ? "../" : "";
const topic = document.body.dataset.topic || "pandas";
const found = topics.find(([id]) => id === topic);
const sidebarLinks = topics.map(([id,title]) => `<a href="${base}pages/${id}.html">${title}</a>`).join("");
const nav = `
  <header class="topbar"><a class="brand" href="${base}index.html"><span>Pandas</span><b>Learn</b></a>
    <nav class="main-nav"><a href="${base}index.html">Tutorial</a><a href="${base}index.html#pandas-reference">Reference</a><a href="${base}pages/whats-new.html">What's New in pandas</a><a href="${base}index.html#pandas-exercise">Exercise</a></nav>
  </header>
  <div class="search-row"><label class="search"><span>⌕</span><input id="topicSearch" type="search" placeholder="Search pandas topics…" autocomplete="off"></label></div>
  <div class="search-results" id="topicSearchResults" hidden></div>
  <aside class="sidebar" id="sidebar"><div class="sidebar-title">PANDAS TUTORIAL</div><a href="${base}index.html">Pandas HOME</a>${sidebarLinks}</aside>`;
const footer = `<footer class="topic-footer"><p>Pandas Learn Tutorial</p><a href="${base}index.html">Back to home ↑</a></footer>`;

function codeBlock(id, code) {
  return `<div class="topic-code"><div class="topic-code-head"><span>Python</span><button class="copy-topic-code" data-code="${id}">Copy code</button></div><pre><code class="language-python" id="code-${id}">${escapeHtml(code)}</code></pre></div>`;
}
function topicPage([id,title,description,code,points]) {
  return `${nav}<main class="topic"><section class="topic-hero"><div><span class="eyebrow">PANDAS TUTORIAL</span><h1>${title}</h1><p>${description}</p></div><div class="release-card"><div class="release-head"><span>Topic</span><b>${String(topics.findIndex(x => x[0] === id)+1).padStart(2,"0")} / ${topics.length}</b></div><small>Read, understand, then run the example.</small></div></section>
    <div class="topic-content"><section class="lesson-section"><h2>Overview</h2><p>${description} This page explains the idea, syntax, and important behavior you should remember.</p></section><section class="lesson-section"><h2>Example</h2>${codeBlock(id,code)}</section><section class="lesson-section"><h2>Key points</h2><ul>${points.map(p => `<li>${p}</li>`).join("")}</ul></section><section class="lesson-section"><h2>How to use it</h2><p>Run the example in the browser exercise. Change values, labels, or options and compare the result.</p><div class="topic-callout"><b>Watch out:</b> check index alignment, dtypes, duplicate labels, and missing values.</div></section></div></main>${footer}`;
}
function homePage() {
  return `${nav}<main class="topic" id="pandas-home"><section class="topic-hero"><div><span class="eyebrow">THE COMPLETE PANDAS GUIDE</span><h1>Learn Pandas</h1><p>Understand Series and DataFrames, cleaning, filtering, grouping, combining, reshaping, and practical tabular Python workflows.</p></div><div class="release-card"><div class="release-head"><span>Pandas in practice</span><b>● Python library</b></div><div class="code-preview"><pre><code class="language-python">import pandas as pd
scores = pd.Series([72, 85, 91])
print(scores.mean())</code></pre></div></div></section>
    <div class="topic-content"><section class="lesson-section" id="pandas-reference"><h2>Pandas Tutorial Topics</h2><div class="topic-card-grid">${topics.map(([id,title]) => `<a href="${base}pages/${id}.html"><b>${title}</b><span>Open detailed lesson</span></a>`).join("")}</div></section><section class="lesson-section" id="pandas-exercise"><h2>Try pandas yourself</h2><p>The browser runner loads Python and pandas with Pyodide; first use needs internet access.</p><div class="topic-editor"><div class="topic-editor-head"><span>main.py</span><button id="runTopicEditor">Run ▶</button></div><textarea id="topicCodeEditor">import pandas as pd

scores = pd.DataFrame({"name": ["Asha", "Ravi"], "score": [88, 91]})
print(scores)
print("Average:", scores["score"].mean())</textarea></div><div class="topic-output" id="topicEditorOutput">Your output will appear here.</div></section></div></main>${footer}`;
}
function whatsNewPage() {
  return `${nav}<main class="topic"><section class="topic-hero"><div><span class="eyebrow">PANDAS RELEASE GUIDE</span><h1>What's New in pandas</h1><p>Keep track of pandas version changes and maintain compatibility.</p></div></section><div class="topic-content"><section class="lesson-section"><h2>Upgrade highlights</h2><ul><li>Review deprecations and API changes before upgrading.</li><li>Check NumPy, Python, and optional I/O package compatibility.</li><li>Test dtype inference and string/copy behavior on representative data.</li><li>Consult the pandas release notes for the target version.</li></ul></section><section class="lesson-section"><h2>Upgrade checklist</h2><ol><li>Pin and test pandas in an isolated environment.</li><li>Run tests and address deprecation warnings.</li><li>Verify binary/optional dependencies.</li><li>Review dtype and method changes on real workflows.</li></ol></section></div></main>${footer}`;
}

if (topic === "pandas") document.getElementById("topicApp").innerHTML = homePage();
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
  runButton.disabled = true; output.textContent = "Loading Python and pandas…";
  try {
    if (!window.loadPyodide) throw new Error("Pyodide could not be loaded.");
    pyodidePromise ||= (async()=>{const p=await window.loadPyodide({indexURL:"https://cdn.jsdelivr.net/pyodide/v0.27.7/full/"}); await p.loadPackage("pandas"); return p;})();
    const pyodide = await pyodidePromise;
    pyodide.setStdout({batched:text=>{output.textContent = output.textContent==="Loading Python and pandas…" ? text : output.textContent+"\n"+text;}});
    pyodide.setStderr({batched:text=>{output.textContent += "\n"+text;}});
    output.textContent = ""; await pyodide.runPythonAsync(code);
  } catch (error) { output.textContent = String(error); }
  finally { runButton.disabled=false; }
});

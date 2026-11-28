# Zachary Halaby — portfolio

Public portfolio source for Zachary Halaby, designed for GitHub Pages at the repository root on `main`.

The site presents 32 distinct entries across classroom software, liquidity research, data workflows, Solidity coursework and other engineering/research prototypes. Project notes distinguish preserved implementations, reduced demonstrations, reconstructed interfaces and documentation-only references. Classroom projects credit Zachary Halaby as creator and workflow designer, developed and iterated with AI coding assistance.

- [Primary GitHub profile](https://github.com/Zaliensen)
- [Classroom source collection](https://github.com/Zaliensen/classroom-workflows)
- [Liquidity research source and synthetic review dashboard](https://github.com/Zaliensen/liquidity-rewards-research)
- [Data coursework, reviewed workbook and Python checks](https://github.com/Zaliensen/data-analysis-coursework)
- [Original Solidity voting dApp](https://github.com/Zaliensen/Week4dapp/tree/master)
- [Original Solidity final project](https://github.com/Encode-SolidityBootcamp-Q2-Group9/finalProject/tree/master)

Four featured projects introduce response tracking, liquidity research, guided task sequencing and recovered data coursework. The full catalog has dedicated filters and visible groups for smart contracts, data/research and other engineering prototypes, followed by additional classroom work and ongoing prototypes. Original team-source links point directly to the substantive branches; local review changes are not presented as changes in those historical repos. The classroom setting is Smartboard touch use; keyboard interaction is a backup.

## Hosting and local preview

This is plain HTML, CSS and JavaScript. No dependency install or build step is required. GitHub Pages should serve the root of `main`; `.nojekyll` preserves the static files as supplied.

With an existing Python 3 installation:

```text
python -m http.server 8765 --bind 127.0.0.1
```

Open `http://127.0.0.1:8765/`. Use HTTP for the PDF.js module and worker; other demos also work from a static server.

## Contents and attribution

Only reviewed website files, explicit demo assets and rendered project notes are included. The gradebook download contains invented values. The data-coursework workbook uses course-provided exercise values with synthetic payroll labels and explicit review assumptions; it is not student data. No private career documents, resumes, original classroom archives, learner records, recordings, recovery inventories or credentials are included.

Third-party PDF.js files and their Apache-2.0 notice remain in `demos/pdf-slideshow-clicker/vendor/`. Project-specific source and license-status notes remain applicable; this repository does not assert a blanket license for all work. The portfolio makes no educational-effectiveness, deployment-scale or accessibility-certification claim.

## Verification

The companion source repository documents `node scripts/verify.mjs --site ../zaliensen.github.io` for runtime-file synchronization and site links, alongside its project checks. Browser touch/pointer checks are reported separately from physical Smartboard testing.

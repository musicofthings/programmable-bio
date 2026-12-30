# Programmable Bio

**A programmable biology initiative of Nucleome Informatics Pvt Ltd.**

The public site connects in-silico hypotheses to empirical evidence through
Nucleome's NGS, nanopore-based plasmid and mRNA QC, multi-omics, and
bioinformatics services. Service scope, sample requirements, method suitability,
regulatory fit, and deliverables must be confirmed with Nucleome for each project.

Live site: [programmablebio.tech](https://programmablebio.tech)

Nucleome Informatics: [nucleomeinfo.com](https://www.nucleomeinfo.com/)

## Development

The site is built with [Eleventy](https://www.11ty.dev/) from templates in
`src/` and shared partials in `_includes/`.

```bash
npm install
npm run serve
npm run build
npm run check
npm run test:e2e
```

`npm run check` builds the site, validates generated HTML, checks internal links
and redirects, and rejects legacy positioning or unfinished placeholders. The
Playwright suite covers the service pages, accessibility, responsive layout,
navigation, service messaging, and legacy redirects.

GitHub Actions builds, validates, tests, and deploys to GitHub Pages on pushes to
`main`.

## Public information architecture

| Page | Purpose |
|---|---|
| `/` | Programmable Bio brand, Nucleome attribution, and biopharma services overview |
| `/services/biopharma-qc/` | Priority nanopore-based plasmid and mRNA QC |
| `/services/ngs/` | Long-read and short-read NGS, multi-omics, and analysis overview |
| `/services/microbiology/` | Microbial sequencing for selected biopharma and research needs |
| `/services/methylation/` | Secondary nanopore DNA/RNA modification research capability |
| `/how-it-works.html` | Project scoping and delivery approach |
| `/express-interest.html` | Safe project-enquiry guidance and Nucleome contact links |
| `/privacy.html` | Website privacy and external Nucleome contact links |
| `/404.html` | Custom not-found page |

Removed legacy pages resolve through noindex redirects. Old investor, autonomous
lab, protein-expression, proposed-partnership, and speculative platform content
is no longer part of the public site.

## Claims and contact

Brochure content informs the service descriptions. The website distinguishes
brochure-described GMP-aligned options from GMP certification, validation, or
regulatory acceptance; none is implied. It does not collect enquiries through
an embedded form. Project enquiries link to Nucleome's official contact page or
`info@nucleomeinfo.com`.

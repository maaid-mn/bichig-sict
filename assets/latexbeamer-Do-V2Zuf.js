import"./markdown-DfcDXoGI.js";import{It as e,X as t}from"./index-yz24i9_Y.js";import{inline as n,oneLine as r}from"./latexinline-CXSbNNJc.js";import{BEAMER_PREAMBLE as i,exportExtras as a,metaText as o,n as s,r as c,t as l}from"./latex-BZvA0maR.js";var u=`\\usepackage{pgfpages}
\\setbeameroption{show notes on second screen=right}
`;function d(e){return e.some(e=>e.type===`codeblock`?!0:e.type===`latex`?e.env===`verbatim`:(e.type===`div`||e.type===`quote`)&&d(e.children))}function f(t){return t.some(t=>t.type===`latex`?e(t.value):(t.type===`div`||t.type===`quote`)&&f(t.children))}function p(e){return e.length?`
\\note{`+c(e).map(e=>s(e,l)).join(`

`)+`}`:``}function m(e){if(e.section)return`\\section{`+r(e.title??[])+`}
\\begin{frame}
\\sectionpage`+p(e.notes)+`
\\end{frame}`;let t=d(e.blocks)?f(e.blocks)?`[fragile]`:`[fragile=singleslide]`:``,n=e.blocks.map(e=>e.type===`heading`?`\\textbf{`+r(e.children)+`}\\par`:s(e,l)).filter(e=>e!==``).join(`

`);return`\\begin{frame}`+t+(e.title===null?``:`{`+r(e.title)+`}`)+`
`+n+p(e.notes)+`
\\end{frame}`}function h(e,s=i,c={}){let l=t(e),d=[s.replace(/\s*$/,`
`)+(c.notesScreen?u:``)];if(l.title!==null){let e=`\\title{`+r(l.title)+`}
`;l.subtitle.length&&(e+=`\\subtitle{`+l.subtitle.map(n).join(` \\\\ `)+`}
`);let t=o(l.meta.author),i=o(l.meta.institute),a=o(l.meta.date);t!==null&&(e+=`\\author{`+t+`}
`),i!==null&&(e+=`\\institute{`+i+`}
`),a!==null&&(e+=`\\date{`+a+`}
`),d.push(e)}d.push(`\\begin{document}
`),l.title!==null&&d.push(`\\begin{frame}
\\titlepage`+p(l.coverNotes)+`
\\end{frame}
`);for(let e of l.slides)d.push(m(e)+`
`);return d.push(`\\end{document}
`),s===`\\documentclass[aspectratio=169]{beamer}
\\usepackage[T2A]{fontenc}
\\usepackage[utf8]{inputenc}
\\usepackage[mongolian]{babel}
\\usepackage{paratype}
\\usepackage{amsmath}
\\usepackage{amssymb}
\\usepackage{array}
\\usepackage{booktabs}
\\usepackage[OT1]{eulervm}
\\usepackage{graphicx}
\\usepackage{listings}
\\usefonttheme[onlymath]{serif}
\\deftranslation[to=mongolian]{Theorem}{Теорем}
\\deftranslation[to=mongolian]{Definition}{Тодорхойлолт}
\\deftranslation[to=mongolian]{Section}{Бүлэг}
\\deftranslation[to=mongolian]{Subsection}{Дэд бүлэг}
`&&d.splice(1,0,a(d.slice(1).join(`
`),!0)),d.join(`
`)}export{h as toBeamer};
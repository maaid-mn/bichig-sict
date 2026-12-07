import{c as e,f as t,i as n,p as r,r as i,v as a}from"./markdown-DfcDXoGI.js";import{a as o,o as s,s as c}from"./html-DzA0R2oC.js";import{i as l,o as u}from"./tablelook-eQhsTt8O.js";import{t as d}from"./flatten-CGwTL7Ju.js";import{i as f,t as p}from"./table-rWRoYg3A.js";import{t as m}from"./latexpreamble-BandVvip.js";import{inline as h,n as g,oneLine as _,t as v}from"./latexinline-CXSbNNJc.js";function y(e,t){let n=!1,r=e=>e.map(e=>n?e:e.type===`div`?{...e,children:r(e.children)}:e.type!==`heading`||t(e.children).trim()===``?e:(n=!0,{type:`latex`,env:`letter-title`,value:`{\\centering\\large\\bfseries `+t(e.children)+`\\par}
\\medskip`,line:e.line}));return r(e)}var b=[`enumi`,`enumii`,`enumiii`,`enumiv`],x=6,S={perType:4,total:x},C={perType:3,total:3};function w(e,t){return(e.ordered?t.enums:t.bullets)<t.perType&&t.depth<t.total}function T(e){return e.entries.flatMap(({item:e,children:t})=>[e,...t.flatMap(T)])}function E(e,t,n){let r=e.ordered?`enumerate`:`itemize`,i=`  `.repeat(t.depth),a=b[t.enums],o=e.ordered&&e.start!==1&&a?i+`\\setcounter{`+a+`}{`+String(e.start-1)+`}
`:``,s={...t,depth:t.depth+1,bullets:t.bullets+ +!e.ordered,enums:t.enums+ +!!e.ordered},c=e=>{let t=n(e),r=t.startsWith(`[`)?`{}`:``;return i+`  \\item `+r+t},l=e.entries.flatMap(({item:e,children:t})=>[c(e),...t.flatMap(e=>w(e,s)?[E(e,s,n)]:T(e).map(c))]);return i+`\\begin{`+r+`}
`+o+l.join(`
`)+`
`+i+`\\end{`+r+`}`}function D(e,t,n,r){let i=n?C:S;return E(e,{depth:0,bullets:0,enums:0,perType:i.perType,total:Math.min(i.total,x-r)},t)}var O={left:`l`,center:`c`,right:`r`},k={left:`\\raggedright`,center:`\\centering`,right:`\\raggedleft`},A=13.7,j=.015,M=.02,N=.42;function ee(e){return(t,n)=>t===0?[]:e?[`\\hline`]:t===1?[`\\midrule`]:[n===`top`?`\\toprule`:`\\bottomrule`]}function P(e,t,{place:n,look:r}={}){let[i,...a]=e.rows,s=!c(i),l=s?e.rows:a,m=l.map(e=>e.map(e=>d(e))),h=p(m,!1,1/0),_=r?.share??null,v=_!==null||h.reduce((e,t)=>e+t,0)>A,y=v?p(m,s,A):h,b=r?.rules===`grid`,x=b?(y.length+1)*j:0,S=_===null?0:A*_-x-M,C=f(y,e.rule,S),w=C.reduce((e,t)=>e+t,0),T=N+(x+M)/C.length,E=e=>_===null?Math.max(.5,e-N).toFixed(2)+`cm`:`\\dimexpr `+(_*e/w).toFixed(4)+`\\linewidth-`+T.toFixed(3)+`cm\\relax`,D=C.map((t,n)=>{let r=e.align[n];return v?`>{`+k[r??`left`]+`\\arraybackslash}p{`+E(t)+`}`:r?O[r]:`l`}),P=b?`|`+D.join(`|`)+`|`:D.join(``),F=r?.rowCm?`\\rule{0pt}{`+r.rowCm+`cm}`:``,I=(e,n)=>C.map((r,i)=>{let a=e[i]??[],s=i===0&&!n?F:``;if(o(a))return s+`\\hrulefill`;let c=t(a);return n&&c?s+`\\textbf{`+c+`}`:s||i>0?s+c:g(c)}).join(` & `)+` \\\\`,L=n===void 0&&s,R=u(r?.rules,L),z=ee(b),B=l.flatMap((e,t)=>[I(e,L&&t===0),...t<l.length-1?z(t===0?R.head:R.rows,`mid`):[]]),V=[`\\begin{tabular}{`+P+`}`,...z(R.top,`top`),...B,...z(R.bottom,`bottom`)];return n===void 0?[`\\par\\addvspace{\\medskipamount}`,`{\\centering\\small`,...V,`\\end{tabular}\\par}`,`\\addvspace{\\medskipamount}`].join(`
`):[`\\renewcommand{\\arraystretch}{1.5}`,...V,`\\end{tabular}`].join(`
`)}var F=[`section`,`subsection`,`subsubsection`,`paragraph`,`subparagraph`],I=/^\\begin\{(?:equation|align|gather|multline|flalign|alignat|displaymath)\*?\}/;function L(e,t){let n=/^(\d+(?:\.\d+)?)%$/.exec(e.keys.width??``)?.[1],r=n===void 0?1/t:Number(n)/100;return String(Math.round(r*.96*1e3)/1e3)+`\\textwidth`}var R={beamer:!1,envs:0},z={beamer:!0,envs:0};function B(e,t){let{beamer:n}=t,r=e.classes.includes(`left`)?`\\raggedright`:e.classes.includes(`center`)?`\\centering`:e.classes.some(e=>e===`right`||e===`signature`)?`\\raggedleft`:void 0,i=l(e.classes,e.keys),a={beamer:n,envs:t.envs,place:r,look:i},o=(e,t=a)=>e.map(e=>K(e,t)).join(`

`);if(e.classes.includes(`notes`))return n?`\\note{`+o(W(e.children))+`}`:``;if(e.classes.includes(`signature`))return`\\bigskip
\\begin{flushright}
`+(e.children.some(e=>e.type===`paragraph`)?`\\linespread{1.25}\\selectfont
`:``)+o(e.children,{...a,envs:t.envs+1})+`
\\end{flushright}`;if(r!==void 0)return`{\\setlength{\\parindent}{0pt}`+r+`
`+o(e.children)+`\\par}`;if(!e.classes.includes(`columns`))return o(e.children);let s=e.children.filter(e=>e.type===`div`&&e.classes.includes(`column`));return s.length?n?`\\begin{columns}[T]
`+s.map(e=>`\\begin{column}{`+L(e,s.length)+`}
`+o(e.children)+`
\\end{column}`).join(`
`)+`
\\end{columns}`:`\\noindent
`+s.map(e=>`\\begin{minipage}[t]{`+L(e,s.length)+`}
`+o(e.children)+`
\\end{minipage}`).join(`\\hfill
`):o(e.children)}function V(e){return e.split(`
`).map(e=>{let t=e.trimStart();return`\\texttt{`+`~`.repeat(e.length-t.length)+v(t)+`}\\\\`}).join(`
`)}function H(e){return e.includes(`\\end{verbatim}`)?V(e):`\\begin{verbatim}
`+e+`
\\end{verbatim}`}var U=/^\s*\\begin\{verbatim\}\n?|\n?\\end\{verbatim\}\s*$/g;function W(e){return e.map(e=>e.type===`codeblock`?{type:`latex`,env:``,value:V(e.value),line:e.line}:e.type===`latex`&&e.env===`verbatim`?{...e,value:V(e.value.replace(U,``))}:e.type===`div`||e.type===`quote`?{...e,children:W(e.children)}:e)}function G(e,t){let{beamer:n,envs:r}=t,i=r<5,a=e.map(e=>K(e,{beamer:n,envs:i?r+1:r})).join(`

`);return i?`\\begin{quote}
`+a+`
\\end{quote}`:a}function K(e,n){switch(e.type){case`heading`:{let t=F[Math.min(e.depth,F.length)-1],n=i(e).includes(`unnumbered`)?`*`:``;return`\\`+t+n+`{`+_(e.children)+`}`}case`meta`:return``;case`div`:return B(e,n);case`paragraph`:return t(e.children)?`\\begin{center}
`+h(e.children).trim()+`
\\end{center}`:h(e.children);case`latex`:return e.value;case`math`:return I.test(e.value)?a(e.value):`\\[
`+a(e.value)+`
\\]`;case`rule`:return`\\noindent\\rule{\\linewidth}{0.4pt}`;case`pagebreak`:return`\\newpage`;case`codeblock`:return H(e.value);case`quote`:return G(e.children,n);case`list`:return D(r(e),h,n.beamer,n.envs);case`table`:return P(e,h,{place:n.place,look:n.look})}}var q=`\\DeclareRobustCommand\\texttugrik{\\leavevmode\\hbox{\\ooalign{Т\\cr
  \\hidewidth\\raisebox{0.42ex}{\\rotatebox{-22}{\\rule{0.42em}{0.09ex}}}\\hidewidth\\cr
  \\hidewidth\\raisebox{0.78ex}{\\rotatebox{-22}{\\rule{0.42em}{0.09ex}}}\\hidewidth\\cr}}}
`,J=`\\makeatletter
\\def\\UTFviii@undefined@err#1{\\fbox{\\tiny ?}}
\\makeatother
`;function Y(e,t){return(e.includes(`\\sout{`)?`\\usepackage[normalem]{ulem}
`:``)+(e.includes(`\\texttugrik`)?(t?``:`\\usepackage{graphicx}
`)+q:``)+J}function X(e){return e.flatMap(e=>e.type===`heading`?[e.depth]:e.type===`div`||e.type===`quote`?X(e.children):[])}function Z(e,t){return e.map(e=>e.type===`heading`?{...e,depth:e.depth-t}:e.type===`div`||e.type===`quote`?{...e,children:Z(e.children,t)}:e)}function Q(e){let t=Math.min(...X(e)),n=t>1&&t<1/0?Z(e,t-1):e;return s(n).map(e=>K(e,R)).filter(e=>e!==``).join(`

`)}function $(t){return t===void 0?null:h(e(t))}function te(e){let t=$(n(e,`title`));if(t===null)return``;let r=$(n(e,`subtitle`)),i=[n(e,`author`),n(e,`institute`)].map($).filter(e=>e!==null).join(` \\\\ `),a=$(n(e,`date`));return`\\title{`+t+(r===null?``:` \\\\[0.5ex] \\large `+r)+`}
\\author{`+i+`}
\\date{`+(a??``)+`}
`}function ne(e,t,n={}){n.letter&&(e=y(e,_));let r=te(e[0]),i=n.pageNumbers!==!1,a=Q(e),o=(t??m(r+a)+(n.letter?`
\\usepackage[a4paper,top=2cm,bottom=2cm,left=3cm,right=1.5cm]{geometry}
\\setlength{\\parindent}{0pt}
\\setlength{\\parskip}{6pt}
\\linespread{1.1}`:``)).replace(/\s*$/,`
`);return o+(t===void 0?Y(r+a,o.includes(`{graphicx}`)):``)+r+`
\\begin{document}

`+(i?``:`\\pagestyle{empty}

`)+(r?`\\maketitle

`:``)+(r&&!i?`\\thispagestyle{empty}

`:``)+(n.toc?`\\tableofcontents

`:``)+a+`

\\end{document}
`}var re=`\\documentclass[aspectratio=169]{beamer}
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
`;export{re as BEAMER_PREAMBLE,Y as exportExtras,$ as metaText,K as n,W as r,z as t,ne as toLatex,Q as toLatexBody};
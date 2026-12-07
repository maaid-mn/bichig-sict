import{t as e}from"./texsource-1q19JZnO.js";import{t}from"./latexpreamble-BandVvip.js";var n=/\\usepackage\[[^\]]*\b(?:T1|T2A)\b[^\]]*\]\{fontenc\}/,r=/\\usepackage\[[^\]]*\b(?:mongolian|russian|ukrainian|bulgarian)\b[^\]]*\]\{babel\}/,i=/\\usepackage(?:\[[^\]]*\])?\{(?:paratype|PTSerif|PTSans|cm-super|lmodern|tempora|fontspec)\}/,a=/^[ \t]*\\(?:usepackage|RequirePackage|makeindex)\b.*$/gm,o=/\\documentclass\b/g,s=/\\end\s*\{document\}/g;function c(t){let n=e.of(t).documentStart();if(n){let r=t.slice(n.index+n[0].length),i=e.of(r).matches(s)[0];return{head:t.slice(0,n.index),body:i?r.slice(0,i.index):r}}let r=[],i=e.of(t).replace(a,e=>(r.push(e),``));return{head:r.join(`
`),body:i}}function l(n){if(e.of(n).matches(o).length)return n;let{head:r,body:i}=c(n);return t(r+`
`+i)+`
`+r.trim()+`
\\begin{document}
`+i+`
\\end{document}
`}function u(t){let a=e.of(t).live();if(i.test(a)||!n.test(a)&&!r.test(a))return null;let o=e.of(t).documentStart()?.index;return o===void 0?null:t.slice(0,o)+`\\usepackage{paratype}
`+t.slice(o)}export{l as previewTex,u as withParatype};
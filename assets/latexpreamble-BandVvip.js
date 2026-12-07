import{t as e}from"./texsource-1q19JZnO.js";import{J as t,Y as n,q as r}from"./index-yz24i9_Y.js";var i=`\\documentclass[12pt,a4paper]{article}
\\usepackage[T2A]{fontenc}
\\usepackage[utf8]{inputenc}
\\usepackage[mongolian]{babel}
\\usepackage{paratype}
`,a=/(?<!\\)\$|(?<!\\)\\[[(]|\\begin\{(?:math|displaymath|equation|align|alignat|gather|multline|flalign)\b/,o=/^\\usepackage(?:\[[^\]]*\])?\{([^{}]+)\}/;function s(e){let i=r.filter(t=>e.includes(`\\begin{`+t.name+`}`)),a=i.filter(n=>!t(e,n.name));return[(i.length>0||e.includes(`\\begin{proof}`))&&`\\usepackage{amsthm}`,...a.flatMap(n)]}function c(t){let n=e.of(t),r=n.packages(),c=n.configuredPackages(),l=e=>!c.has(o.exec(e)?.[1]??``),u=a.test(t),d=[(u||t.includes(`\\eqref`))&&`\\usepackage{amsmath}`,(u||/\\(?:checkmark|mathbb)\b/.test(t))&&`\\usepackage{amssymb}`,t.includes(`\\arraybackslash`)&&`\\usepackage{array}`,t.includes(`\\toprule`)&&`\\usepackage{booktabs}`,t.includes(`\\includegraphics`)&&`\\usepackage{graphicx}`,u&&`\\usepackage[OT1]{eulervm}`,...s(t),/\\(?:href|url)\{/.test(t)&&`\\usepackage{hyperref}`,t.includes(`\\printindex`)&&!r.has(`makeidx`)&&!r.has(`imakeidx`)&&`\\usepackage{makeidx}
\\makeindex`];return(t.includes(`\\chapter`)?i.replace(`{article}`,`{report}`):i).split(`
`).filter(l).join(`
`)+d.filter(e=>typeof e==`string`).filter(l).join(`
`)}export{c as t};
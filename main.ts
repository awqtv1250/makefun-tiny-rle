import{readdirSync as d,readFileSync as r,writeFileSync as w}from'fs';
let e=process.env,i=e.MAKEFUN_INPUT_DIR||'/input',n=d(i)[0];w((e.MAKEFUN_OUTPUT_DIR||'/output')+'/'+n.slice(0,-3)+'.out',(''+r(i+'/'+n)).trim().split(/\s+/).slice(1).map(x=>x.replace(/(.)\1*/g,a=>a.length+a[0])).join(`\n`))

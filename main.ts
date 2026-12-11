f=require('fs');[n]=f.readdirSync(q='/input/');
f.writeFileSync(`/output/${n.slice(0,-2)}out`,`${f.readFileSync(q+n)}`.replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:""))
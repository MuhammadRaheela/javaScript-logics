   
    let a = 10;
    const aValue = document.getElementById('aValue');
    const logEl = document.getElementById('log');
    const buttonsEl = document.getElementById('buttons');
    const searchEl = document.getElementById('search');

    function print(...parts){
      const line = document.createElement('div');
      line.className = 'line';
      line.innerHTML = parts.map(p => {
        if (typeof p === 'object') return '<pre style="display:inline;color:#cde">' + JSON.stringify(p, null, 2) + '</pre>';
        return String(p).replace(/</g,'&lt;');
      }).join(' ');
      logEl.appendChild(line);
      logEl.scrollTop = logEl.scrollHeight;
    }

    function clearLog(){
      logEl.innerHTML = '';
      print('All logs cleared 🧹');
    }

    function resetAll(){
      a = 10;
      aValue.textContent = a;
      clearLog();
      print('a reset to 10');
    }

    function updateA(){
      aValue.textContent = a;
    }

    const examples = [
      { id:1, title: '++a (prefix increment)', fn(){ ++a; print(`++a => ${a}`); updateA(); } },
      { id:2, title: 'a++ (postfix increment)', fn(){ print(`a++ => ${a}`); a++; updateA(); } },
      { id:3, title: '--a (prefix decrement)', fn(){ --a; print(`--a => ${a}`); updateA(); } },
      { id:4, title: 'a-- (postfix decrement)', fn(){ print(`a-- => ${a}`); a--; updateA(); } },
      { id:5, title: '+= operator', fn(){ let b=5; print(`a=${a}, b=${b}`); a += b; updateA(); print(`a += b -> a=${a}`); } },
      { id:6, title: '-= operator', fn(){ let b=3; print(`a=${a}, b=${b}`); a -= b; updateA(); print(`a -= b -> a=${a}`); } },
      { id:7, title: '*= operator', fn(){ let b=2; print(`a=${a}, b=${b}`); a *= b; updateA(); print(`a *= b -> a=${a}`); } },
      { id:8, title: '/= operator', fn(){ let b=2; print(`a=${a}, b=${b}`); a = Math.floor(a / b); updateA(); print(`a /= b -> a=${a}`); } },
      { id:9, title: '% operator (modulo)', fn(){ print(`a % 3 = ${a % 3}`); } },
      { id:10, title: '++ and a++ combined', fn(){ print(`start a=${a}`); print('++a ->', ++a); print('a++ ->', a++); print('final a=', a); updateA(); } },
      { id:11, title: 'Order of operations', fn(){ let x = 2 + 3 * 4; print('2 + 3 * 4 =', x); } },
      { id:12, title: 'Parentheses precedence', fn(){ let x = (2 + 3) * 4; print('(2 + 3) * 4 =', x); } },
      { id:13, title: 'Unary + (to number)', fn(){ print('+ "42" ->', + "42"); } },
      { id:14, title: 'Unary - (negate)', fn(){ print('-5 ->', -5); } },
      { id:15, title: 'Increment in expression', fn(){ let n = 5; print('n++ + ++n ->', n++ + ++n); } },
      { id:16, title: 'isNaN example', fn(){ print('isNaN("abc") ->', isNaN("abc")); print('isNaN("5") ->', isNaN("5")); } },
      { id:17, title: 'typeof examples', fn(){ print('typeof 5 ->', typeof 5); print('typeof "hi" ->', typeof "hi"); print('typeof {} ->', typeof {}); } },
      { id:18, title: 'String concatenation', fn(){ print('"Hello " + "Raheel" ->', "Hello " + "Raheel"); } },
      { id:19, title: 'Number + String', fn(){ print('5 + "5" ->', 5 + "5"); } },
      { id:20, title: 'parseInt / parseFloat', fn(){ print('parseInt("12px") ->', parseInt("12px")); print('parseFloat("3.14em") ->', parseFloat("3.14em")); } },

      { id:21, title: '== vs ===', fn(){ print('5 == "5" ->', 5 == "5"); print('5 === "5" ->', 5 === "5"); } },
      { id:22, title: 'null vs undefined', fn(){ print('null == undefined ->', null == undefined); print('null === undefined ->', null === undefined); } },
      { id:23, title: 'Truthy / Falsy', fn(){ [0,"",null,undefined,1,"a"].forEach(v=>print(`${JSON.stringify(v)} -> ${!!v}`)); } },
      { id:24, title: 'Logical AND (&&)', fn(){ print('true && false ->', true && false); } },
      { id:25, title: 'Logical OR (||)', fn(){ print('false || "yes" ->', false || "yes"); } },
      { id:26, title: 'Logical NOT (!)', fn(){ print('!true ->', !true); } },
      { id:27, title: 'Short-circuit &&', fn(){ function A(){ print('A called'); return true } function B(){ print('B called'); return false } print('A() && B() ->'); print(A() && B()); } },
      { id:28, title: 'Short-circuit ||', fn(){ function A(){ print('A called'); return false } function B(){ print('B called'); return "ok" } print('A() || B() ->', A() || B()); } },
      { id:29, title: 'Ternary operator', fn(){ let msg = a > 10 ? "a > 10" : "a <= 10"; print('Ternary ->', msg); } },
      { id:30, title: 'Chained comparison (simulate)', fn(){ let x=5; print('5 < x < 10 ??? -> JS interprets left-to-right: (5 < x) < 10 ->', (5 < x) < 10); } },
      { id:31, title: 'Comparison with objects', fn(){ let obj = {}; print('obj == {} ->', obj == {}); print('obj === obj ->', obj === obj); } },
      { id:32, title: 'NaN is not equal to itself', fn(){ print('NaN === NaN ->', NaN === NaN); print('isNaN(NaN) ->', isNaN(NaN)); } },
      { id:33, title: 'Infinity behavior', fn(){ print('1/0 ->', 1/0); print('typeof Infinity ->', typeof Infinity); } },
      { id:34, title: 'Comparing arrays', fn(){ print('[1,2] == "1,2" ->', [1,2] == "1,2"); print('[1] == 1 ->', [1] == 1); } },
      { id:35, title: 'Bitwise AND (&)', fn(){ print('5 & 3 ->', 5 & 3); } },
      { id:36, title: 'Bitwise OR (|)', fn(){ print('5 | 2 ->', 5 | 2); } },
      { id:37, title: 'Shift operators', fn(){ print('8 >> 2 ->', 8 >> 2); print('2 << 3 ->', 2 << 3); } },
      { id:38, title: 'Boolean conversion', fn(){ print('Boolean("") ->', Boolean("")); print('Boolean("0") ->', Boolean("0")); } },
      { id:39, title: 'Double negation trick', fn(){ print('!!"text" ->', !!"text"); } },
      { id:40, title: 'Optional chaining ?', fn(){ let obj = {x:{y:5}}; print('obj?.x?.y ->', obj?.x?.y); print('obj?.z?.y ->', obj?.z?.y); } },

      { id:41, title: 'Create array', fn(){ let arr=[1,2,3]; print('arr ->', arr); } },
      { id:42, title: 'push / pop', fn(){ let arr=[1,2]; arr.push(3); print('after push ->', arr); arr.pop(); print('after pop ->', arr); } },
      { id:43, title: 'shift / unshift', fn(){ let arr=[2,3]; arr.unshift(1); print('after unshift ->', arr); arr.shift(); print('after shift ->', arr); } },
      { id:44, title: 'indexOf / includes', fn(){ let arr=[5,6,7]; print('indexOf 6 ->', arr.indexOf(6)); print('includes 9 ->', arr.includes(9)); } },
      { id:45, title: 'slice / splice', fn(){ let arr=[1,2,3,4]; print('slice(1,3) ->', arr.slice(1,3)); let a=arr.slice(); a.splice(1,2); print('splice copy remove ->', a); } },
      { id:46, title: 'map', fn(){ let arr=[1,2,3]; print('map *2 ->', arr.map(x=>x*2)); } },
      { id:47, title: 'filter', fn(){ let arr=[1,2,3,4]; print('filter >2 ->', arr.filter(x=>x>2)); } },
      { id:48, title: 'reduce', fn(){ let arr=[1,2,3,4]; print('sum reduce ->', arr.reduce((s,v)=>s+v,0)); } },
      { id:49, title: 'forEach', fn(){ let arr=['a','b','c']; arr.forEach((v,i)=>print(`forEach ${i}: ${v}`)); } },
      { id:50, title: 'find / findIndex', fn(){ let arr=[10,20,30]; print('find >15 ->', arr.find(x=>x>15)); print('findIndex >15 ->', arr.findIndex(x=>x>15)); } },
      { id:51, title: 'flat', fn(){ let arr=[1,[2,3],[4,[5]]]; print('flat(1) ->', arr.flat(1)); print('flat(2) ->', arr.flat(2)); } },
      { id:52, title: 'concat', fn(){ print('concat ->', [1,2].concat([3,4])); } },
      { id:53, title: 'join', fn(){ print('[a,b].join("-") ->', ['a','b'].join('-')); } },
      { id:54, title: 'Array.from', fn(){ print('Array.from("abc") ->', Array.from("abc")); } },
      { id:55, title: 'Array.of', fn(){ print('Array.of(7) ->', Array.of(7)); } },
      { id:56, title: 'fill', fn(){ let a=[1,2,3,4]; a.fill(0,1,3); print('fill ->', a); } },
      { id:57, title: 'reverse', fn(){ let a=[1,2,3]; print('reverse copy ->', [...a].reverse()); } },
      { id:58, title: 'sort numeric', fn(){ let a=[3,1,10]; print('default sort ->', [...a].sort()); print('numeric sort ->', [...a].sort((x,y)=>x-y)); } },
      { id:59, title: 'destructuring array', fn(){ let [x,y,...rest] = [1,2,3,4]; print('x,y,rest ->', x,y,rest); } },
      { id:60, title: 'spread in arrays', fn(){ let a=[1,2]; let b=[...a,3,4]; print('spread ->', b); } },
      { id:61, title: 'multi-dim iteration', fn(){ let mat=[[1,2],[3,4]]; for(let r=0;r<mat.length;r++){ print('row',r, mat[r]); } } },
      { id:62, title: 'array reduce to object', fn(){ let arr=[['a',1],['b',2]]; let obj=arr.reduce((o,[k,v])=> (o[k]=v,o),{}); print('to object ->', obj); } },
      { id:63, title: 'array every / some', fn(){ let a=[2,4,6]; print('every even ->', a.every(x=>x%2==0)); print('some >5 ->', a.some(x=>x>5)); } },
      { id:64, title: 'array iterator keys/values', fn(){ let a=['x','y']; for(let [i,v] of a.entries()) print(i,v); } },
      { id:65, title: 'immutability with map', fn(){ let a=[1,2]; let b=a.map(x=>x+1); print('a ->', a, 'b ->', b); } },
      { id:66, title: 'chunk array', fn(){ let arr=[1,2,3,4,5]; let size=2; let chunks=[]; for(let i=0;i<arr.length;i+=size) chunks.push(arr.slice(i,i+size)); print('chunks ->', chunks); } },
      { id:67, title: 'unique values via Set', fn(){ let a=[1,2,2,3]; print('unique ->', [...new Set(a)]); } },
      { id:68, title: 'count occurrences', fn(){ let a=['a','b','a']; let counts={}; a.forEach(x=>counts[x]=(counts[x]||0)+1); print('counts ->', counts); } },
      { id:69, title: 'zip arrays', fn(){ let a=[1,2], b=['a','b']; print('zip ->', a.map((v,i)=>[v,b[i]])); } },
      { id:70, title: 'sliding window sum', fn(){ let a=[1,2,3,4]; let k=2; for(let i=0;i<=a.length-k;i++){ print('sum',i, a.slice(i,i+k).reduce((s,v)=>s+v,0)); } } },

      /* 71-100: Loops & control flow */
      { id:71, title: 'for loop classic', fn(){ for(let i=0;i<3;i++) print('for i=',i); } },
      { id:72, title: 'while loop', fn(){ let i=0; while(i<3){ print('while',i); i++; } } },
      { id:73, title: 'do-while loop', fn(){ let i=0; do{ print('do',i); i++; } while(i<2); } },
      { id:74, title: 'break in loop', fn(){ for(let i=0;i<5;i++){ if(i===3){ print('breaking at',i); break } print(i) } } },
      { id:75, title: 'continue in loop', fn(){ for(let i=0;i<5;i++){ if(i===2) continue; print('val',i); } } },
      { id:76, title: 'label and break', fn(){ outer: for(let i=0;i<3;i++){ for(let j=0;j<3;j++){ if(i+j>3){ print('breaking outer at',i,j); break outer } } } } },
      { id:77, title: 'for...of', fn(){ for(let v of [10,20]) print('for...of',v); } },
      { id:78, title: 'for...in', fn(){ let o={a:1,b:2}; for(let k in o) print('for...in',k,o[k]); } },
      { id:79, title: 'try / catch', fn(){ try{ throw new Error('demo') } catch(e){ print('caught ->', e.message) } } },
      { id:80, title: 'throw custom', fn(){ try{ if(true) throw 'bad'; } catch(e){ print('thrown ->', e) } } },
      { id:81, title: 'switch example', fn(){ let n=2; switch(n){ case 1: print('one'); break; case 2: print('two'); break; default: print('other'); } } },
      { id:82, title: 'multiple case fallthrough', fn(){ let n=1; switch(n){ case 1: case 2: print('one-or-two'); break } } },
      { id:83, title: 'conditional assignment', fn(){ let val = a>10 && 'big' || 'small'; print('val ->', val); } },
      { id:84, title: 'nullish coalescing ??', fn(){ let x = null; print('x ?? 5 ->', x ?? 5); } },
      { id:85, title: 'logical assignment ||= &&=', fn(){ let obj={}; obj.x ||= 5; print('obj.x ||=5 ->', obj.x); } },
      { id:86, title: 'function hoisting', fn(){ print('fnBeforeCall ->', typeof hoistedFn); function hoistedFn(){ return 'ok' } print('after define ->', hoistedFn()); } },
      { id:87, title: 'var vs let scope', fn(){ if(true){ var v=1; let l=2 } print('var v ->', v); try{ print('let l ->', l) }catch(e){ print('let is block scoped') } } },
      { id:88, title: 'IIFE self-invoking', fn(){ (function(){ print('IIFE ran') })(); } },
      { id:89, title: 'memoization (simple)', fn(){ const memo={}; function fib(n){ if(n<2) return n; if(memo[n]) return memo[n]; return memo[n]=fib(n-1)+fib(n-2) } print('fib(6)->', fib(6)); } },
      { id:90, title: 'currying example', fn(){ const add = a => b => a+b; print('add(2)(3)->', add(2)(3)); } },
      { id:91, title: 'closure demo', fn(){ function counter(){ let c=0; return ()=>++c } const c=counter(); print(c(),c()); } },
      { id:92, title: 'module pattern (simple)', fn(){ const MOD = (function(){ let secret=5; return {get:()=>secret} })(); print('MOD.get()->', MOD.get()); } },
      { id:93, title: 'weakmap basic', fn(){ let wm=new WeakMap(); let k={}; wm.set(k,1); print('weakmap has key ->', wm.has(k)); } },
      { id:94, title: 'set basic', fn(){ let s=new Set([1,2,2]); print('set ->', [...s]); } },
      { id:95, title: 'queue via array', fn(){ let q=[]; q.push(1); q.push(2); print('dequeue ->', q.shift()); } },
      { id:96, title: 'stack via array', fn(){ let s=[]; s.push(1); s.push(2); print('pop ->', s.pop()); } },
      { id:97, title: 'binary search (simple)', fn(){ let arr=[1,2,3,4,5]; let target=4; let l=0,r=arr.length-1; while(l<=r){ let m=(l+r)>>1; if(arr[m]===target){ print('found',m); break } if(arr[m]<target) l=m+1; else r=m-1 } } },
      { id:98, title: 'fibonacci loop', fn(){ let a1=0,b1=1,res=[]; for(let i=0;i<7;i++){ res.push(a1); [a1,b1]=[b1,a1+b1] } print('fib->', res); } },
      { id:99, title: 'find prime (simple)', fn(){ function isPrime(n){ if(n<2) return false; for(let i=2;i*i<=n;i++) if(n%i===0) return false; return true } print('isPrime(17)->', isPrime(17)); } },
      { id:100, title: 'palindrome check', fn(){ let s='madam'; print('palindrome?', s===s.split('').reverse().join('')); } },

      { id:101, title: 'string length', fn(){ let s='JavaScript'; print('len ->', s.length); } },
      { id:102, title: 'toUpperCase / toLowerCase', fn(){ let s='Hi'; print(s.toUpperCase(), s.toLowerCase()); } },
      { id:103, title: 'trim / split', fn(){ let s=' a, b ,c '; print(s.trim(), s.split(',')); } },
      { id:104, title: 'includes / startsWith / endsWith', fn(){ let s='hello.js'; print('includes .js ->', s.includes('.js')); print('startsWith hel ->', s.startsWith('hel')); } },
      { id:105, title: 'replace with regex', fn(){ let s='a1 b2 c3'; print(s.replace(/\d/g, '#')); } },
      { id:106, title: 'match regex', fn(){ let s='one 1 two 2'; print(s.match(/\d/g)); } },
      { id:107, title: 'escape regex demo', fn(){ let s='hello.*'; let escaped = s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); print('escaped ->', escaped); } },
      { id:108, title: 'template literals', fn(){ let name='Raheel'; print(`Hello ${name}, a=${a}`); } },
      { id:109, title: 'multiline template', fn(){ print(`line1\nline2\nline3`); } },
      { id:110, title: 'string repeat', fn(){ print('ha'.repeat(3)); } },
      { id:111, title: 'padStart padEnd', fn(){ print('5'.padStart(3,'0'), '5'.padEnd(3,'x')); } },
      { id:112, title: 'charAt / charCodeAt', fn(){ let s='A'; print(s.charAt(0), s.charCodeAt(0)); } },
      { id:113, title: 'date now / format', fn(){ let d=new Date(); print('now ->', d.toString()); } },
      { id:114, title: 'date parts', fn(){ let d=new Date(); print(d.getFullYear(), d.getMonth()+1, d.getDate()); } },
      { id:115, title: 'timestamp -> date', fn(){ let t=1600000000000; print(new Date(t).toString()); } },
      { id:116, title: 'locale string', fn(){ print(new Date().toLocaleString()); } },
      { id:117, title: 'ISO string', fn(){ print(new Date().toISOString()); } },
      { id:118, title: 'parse date', fn(){ print(Date.parse('2020-01-01')); } },
      { id:119, title: 'simple duration ms', fn(){ let start=Date.now(); for(let i=0;i<100000;i++); print('took ms', Date.now()-start); } },
      { id:120, title: 'string to number', fn(){ print(Number('12'), + '12'); } },
      { id:121, title: 'repeat and slice', fn(){ print('pattern', 'abcd'.repeat(2).slice(0,6)); } },
      { id:122, title: 'slugify simple', fn(){ let s='Hello JS World!'; print(s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'')); } },
      { id:123, title: 'reverse string', fn(){ print('abc' .split('').reverse().join('')); } },
      { id:124, title: 'count vowels', fn(){ let s='hello'; print((s.match(/[aeiou]/g)||[]).length); } },
      { id:125, title: 'title case', fn(){ let s='hello world'; print(s.split(' ').map(w=>w[0].toUpperCase()+w.slice(1)).join(' ')); } },
      { id:126, title: 'pad number', fn(){ let n=5; print(String(n).padStart(3,'0')); } },
      { id:127, title: 'format currency en', fn(){ print((1234.5).toLocaleString('en-US',{style:'currency',currency:'USD'})); } },
      { id:128, title: 'extract numbers from string', fn(){ let s='a1b2'; print(s.match(/\d/g).map(Number)); } },
      { id:129, title: 'random hex color', fn(){ print('#'+Math.floor(Math.random()*16777215).toString(16).padStart(6,'0')); } },
      { id:130, title: 'truncate string', fn(){ let s='This is long'; print(s.length>6 ? s.slice(0,6)+'...' : s); } },

      /* 131-160: Functions, arrow, this, bind, call, apply */
      { id:131, title: 'function declaration', fn(){ function add(x,y){ return x+y } print('add 2+3 ->', add(2,3)); } },
      { id:132, title: 'arrow function', fn(){ const f = x => x*2; print('f(5)->', f(5)); } },
      { id:133, title: 'default params', fn(){ function greet(n='Guest'){ return 'Hi '+n } print(greet()); } },
      { id:134, title: 'rest params', fn(){ function sum(...nums){ return nums.reduce((s,v)=>s+v,0) } print('sum ->', sum(1,2,3)); } },
      { id:135, title: 'spread in function', fn(){ function max(a,b,c){ return Math.max(a,b,c) } print('max ->', max(...[3,7,2])); } },
      { id:136, title: 'this in function (global)', fn(){ function f(){ print('this type ->', typeof this) } f(); } },
      { id:137, title: 'bind example', fn(){ const obj={x:5, get(){ return this.x }}; const g = obj.get.bind(obj); print('bind ->', g()); } },
      { id:138, title: 'call / apply', fn(){ function show(a,b){ return this.name+' '+a+b } const o={name:'R'}; print('call ->', show.call(o,1,2)); print('apply ->', show.apply(o,[1,2])); } },
      { id:139, title: 'higher-order function', fn(){ function twice(f){ return x=>f(f(x)) } const add1 = x=>x+1; print('twice add1 ->', twice(add1)(5)); } },
      { id:140, title: 'pure function vs impure', fn(){ let x=1; function pure(a){ return a+1 } function impure(){ x++; print('impure changed x to', x) } print('pure(2)->', pure(2)); impure(); } },

      /* 161-200: Advanced & web APIs simulation */
      { id:161, title: 'class ES6', fn(){ class C{ constructor(v){ this.v=v } get(){ return this.v } } let c = new C(7); print('class get->', c.get()); } },
      { id:162, title: 'prototype example', fn(){ function P(){} P.prototype.hello = ()=> 'hi'; print('proto hello ->', (new P()).hello()); } },
      { id:163, title: 'module-like (IIFE) returning API', fn(){ const API = (function(){ let secret=9; return {get:()=>secret} })(); print('API.get->',API.get()); } },
      { id:164, title: 'Promise basic', fn(){ const p = new Promise((res,rej)=> res('done')); p.then(v=>print('promise then ->', v)); } },
      { id:165, title: 'Promise reject', fn(){ Promise.reject('err').catch(e=>print('caught',e)); } },
      { id:166, title: 'Promise.all', fn(){ Promise.all([Promise.resolve(1), Promise.resolve(2)]).then(v=>print('all ->',v)); } },
      { id:167, title: 'async / await (simulate)', fn(){ (async function(){ const v = await Promise.resolve('ok'); print('async/await ->', v); })(); } },
      { id:168, title: 'setTimeout demo', fn(){ print('setTimeout(500ms) scheduled'); setTimeout(()=>print('timeout fired after 500ms'),500); } },
      { id:169, title: 'setInterval demo (stops after 3)', fn(){ let i=0; let id=setInterval(()=>{ print('interval tick',++i); if(i>=3) { clearInterval(id); print('interval cleared') } },300); } },
      { id:170, title: 'localStorage set/get (if available)', fn(){ try{ localStorage.setItem('r','hello'); print('ls get ->', localStorage.getItem('r')); }catch(e){ print('localStorage not available') } } },
      { id:171, title: 'sessionStorage demo', fn(){ try{ sessionStorage.setItem('s','1'); print('session ->', sessionStorage.getItem('s')); }catch(e){ print('sessionStorage not available') } } },
      { id:172, title: 'JSON stringify / parse', fn(){ let o={a:1}; let s=JSON.stringify(o); print('json ->', s); print('parse ->', JSON.parse(s)); } },
      { id:173, title: 'fetch simulated (no network)', fn(){ print('Simulate fetch -> using Promise'); new Promise(res=>res({ok:true,json:()=>({data:1})})).then(r=>r.json()).then(j=>print('fetched',j)); } },
      { id:174, title: 'try-catch-finally', fn(){ try{ throw 'err' } catch(e){ print('caught',e) } finally{ print('finally always runs') } } },
      { id:175, title: 'proxy basic (get)', fn(){ let target={a:1}; let p = new Proxy(target,{ get(t,k){ return k in t? t[k] : 'missing' } }); print('p.a ->', p.a, 'p.b->', p.b); } },
      { id:176, title: 'Reflect example', fn(){ let o={}; Reflect.set(o,'x',5); print('reflect get ->', Reflect.get(o,'x')); } },
      { id:177, title: 'WeakSet demo', fn(){ let ws=new WeakSet(); let o={}; ws.add(o); print('weakset has o ->', ws.has(o)); } },
      { id:178, title: 'URLSearchParams demo', fn(){ let p = new URLSearchParams('a=1&b=2'); print('get a ->', p.get('a')); } },
      { id:179, title: 'Intl.NumberFormat', fn(){ print(new Intl.NumberFormat('en-US').format(1234567)); } },
      { id:180, title: 'Performance.now()', fn(){ if(window.performance) print('perf now ->', performance.now()); else print('performance not available'); } },
      { id:181, title: 'Blob & URL.createObjectURL (demo)', fn(){ try{ let b = new Blob(['hello'],{type:'text/plain'}); let u = URL.createObjectURL(b); print('blob url ->', u); URL.revokeObjectURL(u); }catch(e){ print('Blob not supported') } } },
      { id:182, title: 'Custom event (dispatch)', fn(){ let ev = new CustomEvent('my', { detail: 42 }); window.addEventListener('my', e=>print('custom event detail', e.detail)); window.dispatchEvent(ev); } },
      { id:183, title: 'element creation & append', fn(){ let d=document.createElement('div'); d.textContent='Created by example'; d.style.color='#0f0'; d.style.margin='6px 0'; logEl.appendChild(d); print('Appended element to log'); } },
      { id:184, title: 'pointer / mouse hint', fn(){ print('Try clicking anywhere after this example (no-op)'); } },
      { id:185, title: 'binary to decimal', fn(){ print('0b1010 ->', parseInt('1010',2)); } },
      { id:186, title: 'decimal to hex', fn(){ print('255 ->', (255).toString(16)); } },
      { id:187, title: 'bigint example', fn(){ let b = 12345678901234567890n; print('bigint ->', b); } },
      { id:188, title: 'optional chaining with function', fn(){ let o = {a:()=>5}; print('o.a?.() ->', o.a?.()); } },
      { id:189, title: 'nullish coalescing in object', fn(){ let o={x:null}; print('o.x ?? 7 ->', o.x ?? 7); } },
      { id:190, title: 'Object.entries / keys / values', fn(){ let o={a:1,b:2}; print('entries->', Object.entries(o)); print('keys->', Object.keys(o)); print('values->', Object.values(o)); } },
      { id:191, title: 'Object.assign', fn(){ let a={x:1}; let b={y:2}; print(Object.assign({},a,b)); } },
      { id:192, title: 'shallow vs deep copy (demo)', fn(){ let o={a:{b:1}}; let s=Object.assign({},o); o.a.b=2; print('shallow copy changes ->', s.a.b); } },
      { id:193, title: 'structuredClone (if available)', fn(){ try{ let o={a:{b:1}}; let c = structuredClone(o); o.a.b=3; print('structuredClone ->', c.a.b); }catch(e){ print('structuredClone not available') } } },
      { id:194, title: 'debounce (simple)', fn(){ function debounce(fn,ms){ let t; return (...a)=>{ clearTimeout(t); t=setTimeout(()=>fn(...a),ms) } } let d = debounce(()=>print('debounced'),200); d(); d(); setTimeout(()=>d(),100); } },
      { id:195, title: 'throttle (simple)', fn(){ function throttle(fn,ms){ let busy=false; return (...a)=>{ if(busy) return; busy=true; fn(...a); setTimeout(()=>busy=false,ms) } } let tfn = throttle(()=>print('throttled'),200); tfn(); tfn(); } },
      { id:196, title: 'zip object keys/values', fn(){ let o={a:1,b:2}; print(Object.keys(o).map(k=>[k,o[k]])); } },
      { id:197, title: 'flatten object to query string', fn(){ let o={a:1,b:2}; print(new URLSearchParams(o).toString()); } },
      { id:198, title: 'deep freeze', fn(){ function deepFreeze(obj){ Object.getOwnPropertyNames(obj).forEach(prop=>{ if(typeof obj[prop]==='object' && obj[prop]!==null) deepFreeze(obj[prop]) }); return Object.freeze(obj) } let o={a:{b:1}}; deepFreeze(o); try{ o.a.b=2 }catch(e){} print('deep freeze done', o) } },
      { id:199, title: 'compare JSON equality', fn(){ let a={x:1}, b={x:1}; print(JSON.stringify(a)===JSON.stringify(b)); } },
      { id:200, title: 'summary / random tip', fn(){ let tips=['Use const by default','Prefer arrow functions for short callbacks','Avoid mutating state','Comment examples']; print('Random tip ->', tips[Math.floor(Math.random()*tips.length)]); } },
    ];

    function renderButtons(list){
      buttonsEl.innerHTML = '';
      list.forEach(ex=>{
        const btn = document.createElement('button');
        btn.className = 'btn';
        btn.textContent = `${ex.id}. ${ex.title}`;
        btn.onclick = ()=>runExample(ex.id);
        buttonsEl.appendChild(btn);
      });
    }

    function runExample(id){
      const ex = examples.find(e=>e.id===id);
      if(!ex) return;
      try{
        print(`— Running ${ex.id}. ${ex.title}`);
        ex.fn();
        print('— Done');
      }catch(err){
        print('Error:', err && err.message ? err.message : err);
      }
    }

    function filterButtons(){
      const q = (searchEl.value || '').toLowerCase().trim();
      if(!q){ renderButtons(examples); return; }
      const filtered = examples.filter(e=> (e.title + ' ' + e.id).toLowerCase().includes(q));
      renderButtons(filtered);
    }

    renderButtons(examples);
    clearLog();
    print('Welcome! Click any example on the left to run it. Search to filter. Enjoy learning, Muhammad Raheel!');
    updateA();

    window.runExample = runExample;
    window.examples = examples;
    window.print = print;
    window.getA = ()=>a;
    window.setA = v => { a = v; updateA(); print('a set to',a) };

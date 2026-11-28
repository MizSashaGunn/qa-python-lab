// Runs Python in the background, so a loop that never ends can be stopped without freezing the page.
// The engine is Pyodide (MPL-2.0), bundled with this site in vendor/pyodide. Nothing is fetched from anywhere else.
import {loadPyodide} from './vendor/pyodide/pyodide.mjs';
// The made-up call data arrives from the page in the "init" message.

let py=null,ready=null,callsJson='';

async function start(){
  const base=new URL('./vendor/pyodide/',import.meta.url).href;
  // indexURL and packageBaseUrl both point at our own copy, so Pyodide never looks for anything online
  py=await loadPyodide({indexURL:base,packageBaseUrl:base});
  py.FS.mkdirTree('/data');
}

self.onmessage=async e=>{
  const m=e.data;
  if(m.type==='init'){
    callsJson=m.callsJson;
    ready=start().then(()=>{py.FS.writeFile('/data/calls.csv',m.csv);self.postMessage({type:'ready'});})
      .catch(err=>self.postMessage({type:'fail',error:String(err&&err.message||err)}));
    return;
  }
  if(m.type!=='run')return;
  await ready;
  const out=[];
  py.setStdout({batched:s=>out.push(s)});
  py.setStderr({batched:s=>out.push(s)});
  const ns=py.globals.get('dict')();
  try{
    ns.set('_calls_json',callsJson);
    // A fresh workspace every run: the calls list, plus a hidden reference copy the checks use
    py.runPython(`import json
calls = json.loads(_calls_json)
def _result(ok, why='', val=None):
    return json.dumps({'ok': bool(ok), 'why': why, 'val': val})
def _ref():
    return json.loads(_calls_json)`,{globals:ns});
    py.runPython(m.code,{globals:ns});
    let check=null;
    if(m.check){check=py.runPython(m.check,{globals:ns});check=JSON.parse(String(check));}
    self.postMessage({type:'done',id:m.id,ok:true,out:out.join('\n'),check});
  }catch(err){
    self.postMessage({type:'done',id:m.id,ok:false,out:out.join('\n'),error:String(err&&err.message||err)});
  }finally{
    ns.destroy();
  }
};

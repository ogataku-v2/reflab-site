/* REFLAB. 端末間同期（メモ・ボード・お気に入り）。画面と node テストの両方から使う */
(function(root,factory){if(typeof module==="object"&&module.exports)module.exports=factory();else root.RLSync=factory()})(typeof self!=="undefined"?self:this,function(){
"use strict";
var KEYS=["rl_memo","rl_boards","rl_favs"];
function isEmpty(v){return v==null||(Array.isArray(v)?v.length===0:typeof v==="object"?Object.keys(v).length===0:false)}

function create(d){
  var ls=d.ls,timer=null,busy=false,again=false,status="off";
  function jget(k){try{var r=ls.getItem(k);return r?JSON.parse(r):null}catch(e){return null}}
  function jset(k,v){ls.setItem(k,JSON.stringify(v))}
  function meta(){return jget("rl_sync_t")||{}}
  function key(){return ls.getItem("rl_synckey")||""}
  function setStatus(s){status=s;if(d.onStatus)d.onStatus(s)}
  function schedule(ms){clearTimeout(timer);timer=setTimeout(function(){sync()},ms)}
  function dirty(k){
    if(KEYS.indexOf(k)<0)return;
    var m=meta();m[k]=d.now();jset("rl_sync_t",m);
    if(key()&&ls.getItem("rl_sync_init"))schedule(3000);
  }
  function post(send){
    return d.fetch(d.url,{method:"POST",headers:{"content-type":"application/json","x-sync-key":key()},body:JSON.stringify({keys:send})});
  }
  function localAll(stamp){
    var m=meta(),send={};
    KEYS.forEach(function(k){var v=jget(k);if(stamp){if(!isEmpty(v)){m[k]=d.now();send[k]={v:v,t:m[k]}}}else if(m[k]){send[k]={v:v,t:m[k]}}});
    if(stamp)jset("rl_sync_t",m);
    return send;
  }
  function apply(srv){
    var m=meta(),changed=false;
    KEYS.forEach(function(k){var s=srv[k];if(s&&s.t>(m[k]||0)){jset(k,s.v);m[k]=s.t;changed=true}});
    jset("rl_sync_t",m);
    return changed;
  }
  async function readJson(res){return (await res.json()).keys||{}}
  async function run(){
    var init=!!ls.getItem("rl_sync_init"),changed=false,res,srv;
    if(init){
      res=await post(localAll(false));
      if(res.status===401){setStatus("auth");return}
      if(!res.ok)throw new Error("http "+res.status);
      changed=apply(await readJson(res));
    }else{
      res=await post({});
      if(res.status===401){setStatus("auth");return}
      if(!res.ok)throw new Error("http "+res.status);
      srv=await readJson(res);
      var hasSrv=Object.keys(srv).length>0,hasLocal=KEYS.some(function(k){return !isEmpty(jget(k))});
      var useServer=hasSrv;
      if(hasSrv&&hasLocal){
        useServer=!!d.confirm("クラウドにも、この端末にも、メモ・ボード・お気に入りがあります。\n\nOK：クラウドの内容に合わせます（この端末の内容は退避して残します）\nキャンセル：この端末の内容をクラウドに上書きします");
        if(useServer){var bk={};KEYS.forEach(function(k){bk[k]=jget(k)});jset("rl_backup_before_sync",bk)}
      }
      if(useServer){
        var m0=meta();KEYS.forEach(function(k){delete m0[k]});jset("rl_sync_t",m0);
        changed=apply(srv);
      }else{
        res=await post(localAll(true));
        if(res.status===401){setStatus("auth");return}
        if(!res.ok)throw new Error("http "+res.status);
        apply(await readJson(res));
      }
      ls.setItem("rl_sync_init","1");
    }
    ls.setItem("rl_sync_last",String(d.now()));
    setStatus("ok");
    if(changed&&d.onChange)d.onChange();
  }
  async function sync(){
    if(!key()){setStatus("off");return}
    if(busy){again=true;return}
    busy=true;setStatus("busy");
    try{await run()}catch(e){setStatus("error")}
    busy=false;
    if(again){again=false;schedule(500)}
  }
  function setKey(k){
    k=String(k||"").trim();
    if(!k){ls.removeItem("rl_synckey");ls.removeItem("rl_sync_init");setStatus("off");return}
    ls.setItem("rl_synckey",k);ls.removeItem("rl_sync_init");
  }
  return {sync:sync,dirty:dirty,setKey:setKey,hasKey:function(){return !!key()},getStatus:function(){return status},lastSync:function(){return +ls.getItem("rl_sync_last")||0}};
}
return {KEYS:KEYS,create:create};
});

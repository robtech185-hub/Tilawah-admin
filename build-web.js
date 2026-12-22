const fs=require("fs");
fs.rmSync("www",{recursive:true,force:true});fs.mkdirSync("www");
for(const f of ["index.html","config.js","dialog.js","accounts.js","icons.js","tl-ui.js","admin-ui.js","admin-ui.css","assets"])
  fs.cpSync(f,"www/"+f,{recursive:true});

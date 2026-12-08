import { spawn } from 'node:child_process';
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const processes = ['server','client'].map(workspace => spawn(npm,['run','dev','-w',workspace],{stdio:'inherit',shell:process.platform==='win32'}));
let closing=false;
function stop(code=0){if(closing)return;closing=true;for(const child of processes)child.kill();process.exitCode=code;}
for(const child of processes){child.on('exit',code=>stop(code||0));child.on('error',()=>stop(1));}
process.on('SIGINT',()=>stop());process.on('SIGTERM',()=>stop());

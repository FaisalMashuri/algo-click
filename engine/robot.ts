// Dunia robot: tiga instruksi dengan arti pasti. y = 0 ada di baris paling bawah.
export type Command='MOVE'|'TURN_LEFT'|'TURN_RIGHT';
export type Dir=0|1|2|3; // utara, timur, selatan, barat
export type Cell=[x:number,y:number];
export type Level={name:string;width:number;height:number;start:Cell;facing:Dir;goal:Cell;walls:Cell[]};
export type State={x:number;y:number;dir:Dir};
export type Outcome='goal'|'wall'|'edge'|'short';

export const commandNames:Record<Command,string>={MOVE:'Maju',TURN_LEFT:'Belok kiri',TURN_RIGHT:'Belok kanan'};
export const dirNames=['utara','timur','selatan','barat'] as const;
export const delta:Cell[]=[[0,1],[1,0],[0,-1],[-1,0]];

export const mainLevel:Level={name:'Ada dinding',width:5,height:4,start:[0,0],facing:1,goal:[4,0],walls:[[2,0],[2,1]]};
export const levels:Level[]=[
  {name:'Lurus',width:5,height:4,start:[0,0],facing:1,goal:[3,0],walls:[]},
  {name:'Satu belokan',width:5,height:4,start:[0,0],facing:1,goal:[2,2],walls:[]},
  mainLevel,
];

const same=(a:Cell,x:number,y:number)=>a[0]===x&&a[1]===y;
export const startState=(level:Level):State=>({x:level.start[0],y:level.start[1],dir:level.facing});

// Satu instruksi. MOVE yang menabrak tidak memindahkan robot.
export function apply(level:Level,state:State,command:Command):{state:State;blocked?:'wall'|'edge'}{
  if(command!=='MOVE')return {state:{...state,dir:((state.dir+(command==='TURN_LEFT'?3:1))%4) as Dir}};
  const x=state.x+delta[state.dir][0], y=state.y+delta[state.dir][1];
  if(x<0||y<0||x>=level.width||y>=level.height)return {state,blocked:'edge'};
  if(level.walls.some(w=>same(w,x,y)))return {state,blocked:'wall'};
  return {state:{...state,x,y}};
}

// trace[i] = keadaan setelah i instruksi. Berhenti begitu sampai bendera atau menabrak.
export function run(level:Level,program:Command[]):{trace:State[];outcome:Outcome}{
  const trace=[startState(level)];
  for(const command of program){
    const {state,blocked}=apply(level,trace.at(-1)!,command);
    trace.push(state);
    if(blocked)return {trace,outcome:blocked};
    if(same(level.goal,state.x,state.y))return {trace,outcome:'goal'};
  }
  return {trace,outcome:'short'};
}

// Program terpendek: pencarian melebar atas (petak, arah).
export function shortest(level:Level):Command[]|null{
  const key=(s:State)=>`${s.x},${s.y},${s.dir}`;
  const start=startState(level), seen=new Set([key(start)]), queue:{state:State;program:Command[]}[]=[{state:start,program:[]}];
  for(let head=0;head<queue.length;head++){
    const {state,program}=queue[head];
    if(same(level.goal,state.x,state.y))return program;
    for(const command of ['MOVE','TURN_LEFT','TURN_RIGHT'] as Command[]){
      const next=apply(level,state,command);
      if(next.blocked||seen.has(key(next.state)))continue;
      seen.add(key(next.state));queue.push({state:next.state,program:[...program,command]});
    }
  }
  return null;
}

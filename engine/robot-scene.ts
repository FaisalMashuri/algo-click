// Papan robot sebagai balok-balok 3D. Benda ber-id sama bergeser mulus antar langkah.
import {delta,type Level,type State} from './robot';
import {colors,type Item,type Label,type Scene,type Vec} from './scenes';

const gap=1.6;

export function robotScene(level:Level,state:State,{bad=false,visited=[] as State[]}={}):Scene{
  const X=(x:number)=>(x-(level.width-1)/2)*gap, Z=(y:number)=>((level.height-1)/2-y)*gap;
  const it:Item[]=[];
  const goal=level.goal, here=state.x===goal[0]&&state.y===goal[1];
  for(let y=0;y<level.height;y++)for(let x=0;x<level.width;x++){
    const isGoal=x===goal[0]&&y===goal[1], passed=visited.some(v=>v.x===x&&v.y===y);
    it.push({id:`t${x}_${y}`,p:[X(x),0,Z(y)],s:[1.45,.18,1.45],c:isGoal?colors.green:passed?colors.yellow:colors.pale,d:(x+y)*.03});
  }
  level.walls.forEach(([x,y])=>it.push({id:`w${x}_${y}`,p:[X(x),.18,Z(y)],s:[1.3,.95,1.3],c:colors.plum,d:.2}));
  // bendera di tepi petak tujuan supaya tidak menutupi robot
  it.push({id:'pole',p:[X(goal[0])+.55,.18,Z(goal[1])-.55],s:[.08,1.5,.08],c:'#2a0d18'},{id:'flag',p:[X(goal[0])+.85,1.25,Z(goal[1])-.55],s:[.55,.38,.08],c:colors.red});
  const rx=X(state.x), rz=Z(state.y), [dx,dy]=delta[state.dir], nose:Vec=[rx+dx*.52,.55,rz-dy*.52];
  const body=bad?colors.red:here?colors.green:colors.yellow;
  it.push({id:'body',p:[rx,.18,rz],s:[.82,.68,.82],c:body,hop:bad||here},{id:'head',p:[rx,.86,rz],s:[.54,.4,.54],c:colors.white,hop:bad||here},{id:'nose',p:nose,s:[.3,.24,.3],c:'#2a0d18'});
  const lb:Label[]=[
    {t:'utara ↑',p:[0,.2,Z(level.height-1)-1.3],plain:true},
    {t:'timur →',p:[X(level.width-1)+1.7,.2,0],plain:true},
    {t:'bendera',p:[X(goal[0]),1.9,Z(goal[1])]},
  ];
  return {it,lb};
}

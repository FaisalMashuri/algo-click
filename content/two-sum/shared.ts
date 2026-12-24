import type {Option,Step,Visual} from '../../engine/learning';

export const rack=[35,20,90,65,50];
export const target=100;

export const yes=(label:string,feedback:string):Option=>({label,feedback,correct:true});
export const no=(label:string,feedback:string):Option=>({label,feedback});
export const choice=(prompt:string,options:Option[],visual?:Visual):Step=>({kind:'choice',prompt,options,visual});
export const number=(prompt:string,answers:string|string[],wrong:string,right:string):Step=>({kind:'number',prompt,answers:[answers].flat(),wrong,right});
export const order=(prompt:string,cards:string[],wrong:string,right:string):Step=>({kind:'order',prompt,cards,wrong,right});
export const write=(prompt:string,checklist:string[]):Step=>({kind:'write',prompt,checklist});

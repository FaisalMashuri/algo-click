// Satu cerita (voucher Rp100 ribu) dari tahap 1 sampai 6. Draf yang disetujui: docs/draft-materi/v2.
import type {Lesson} from '../engine/learning';
import {think} from './two-sum/01-think';
import {measure} from './two-sum/02-measure';
import {data} from './two-sum/03-data';
import {choose} from './two-sum/04-choose';
import {discover} from './two-sum/05-discover';
import {transfer} from './two-sum/06-transfer';

export const lesson:Lesson={id:'two-sum',title:'Two Sum',stages:[think,measure,data,choose,discover,transfer]};
export const curriculum={paths:[{id:'search-lookup',title:'Search and Lookup',lessons:[lesson]}]};

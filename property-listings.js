/* Asking-price snapshot checked 14 December 2026. Amounts are HKD, and areas are saleable sq ft.
   Building names match the Lands Department map data. Floor bands and flat labels are optional.
   Original listing pages provide photographs and any subsequent price or availability changes. */
const PROPERTY_LISTINGS = [
  {building:'Dragon View Garden', mode:'buy', price:22000000, size:830, beds:3, zone:'high', flat:'A', updated:'2026-12-14',
    url:'https://hk.centanet.com/findproperty/detail/%E9%BE%8D%E6%99%AF%E8%8A%B1%E5%9C%92_DLA609?theme=buy'},
  {building:'Park Towers Tower I', mode:'buy', price:29800000, size:949, beds:3, updated:'2026-12-14',
    url:'https://hk.centanet.com/findproperty/en/detail/Park-Towers_DLM904?theme=buy'},
  {building:'Park Towers Tower I', mode:'rent', price:53000, size:949, beds:3, updated:'2026-12-14',
    url:'https://hk.centanet.com/findproperty/en/detail/Park-Towers_DLQ455?fromagent=40874&theme=rent'},
  {building:'Victoria Centre Block 1', mode:'buy', price:12500000, size:524, beds:2, updated:'2026-12-14',
    url:'https://hk.centanet.com/findproperty/en/detail/Victoria-Centre_DLH967?theme=buy'},
  {building:'Victoria Centre Block 2', mode:'buy', price:19800000, size:1038, beds:2, updated:'2026-12-14',
    url:'https://hk.centanet.com/findproperty/en/detail/Victoria-Centre_DMJ398?theme=buy'},
  {building:'Diva', mode:'rent', price:29000, size:493, beds:2, zone:'high', flat:'C', updated:'2026-12-14',
    url:'https://hk.centanet.com/findproperty/en/detail/DIVA_DNK801?theme=buy'},
  {building:'Merlin Garden', mode:'rent', price:28000, size:496, beds:3, flat:'B', updated:'2026-12-12',
    url:'https://hk.centanet.com/findproperty/en/detail/Merlin-Garden_DOD103?theme=rent'},
  {building:'Sorrento Tower 2', mode:'buy', price:30500000, size:1049, beds:3, flat:'C', updated:'2026-12-14',
    url:'https://hk.centanet.com/findproperty/en/detail/Sorrento%E3%83%BBPHASE-2%E3%83%BBBlock-2_SVW893?theme=buy'},
  {building:'Sorrento Tower 2', mode:'rent', price:56000, size:877, beds:3, zone:'mid', flat:'H', updated:'2026-12-14',
    url:'https://hk.centanet.com/findproperty/en/detail/Sorrento%E3%83%BBPhase-2%E3%83%BBBlock-2_SVW680?theme=rent'},
  {building:'The Waterfront Tower I', mode:'buy', price:22000000, size:948, beds:3, flat:'E', updated:'2026-12-14',
    url:'https://hk.centanet.com/findproperty/en/detail/THE-WATERFRONT%E3%83%BBPhase-1%E3%83%BBTOWER-1_SVE049?theme=buy'},
  {building:'The Waterfront Tower I', mode:'buy', price:18000000, size:638, beds:2, flat:'D', updated:'2026-12-14',
    url:'https://hk.centanet.com/findproperty/en/detail/%E6%BC%BE%E6%97%A5%E5%B1%85_SUR446?fromagent=13070&theme=rent'},
  {building:'Cullinan West Tower 7', mode:'buy', price:14000000, size:526, beds:2, zone:'low', flat:'L', updated:'2026-12-14',
    url:'https://hk.centanet.com/findproperty/en/detail/Cullinan-West_MXL979?theme=buy'},
  {building:'Cullinan West Tower 7', mode:'rent', price:26000, size:353, beds:1, zone:'mid', flat:'F', updated:'2026-12-14',
    url:'https://hk.centanet.com/findproperty/en/detail/CULLINAN-WEST-Phase-5-Cullinan-West-III-TOWER-7_MXL894?theme=rent'},
  {building:'The Crescent Block A', mode:'rent', price:55700, size:2264, beds:3, floor:13, flat:'B', checked:'2026-12-14', provider:'gpa',
    url:'https://www.gpaproperty.gov.hk/en/map-rent_d_result.html?id=2681'},
  {building:'91 Broadcast Drive Block A', mode:'rent', price:49000, size:2020, beds:2, floor:5, flat:'A', checked:'2026-12-14', provider:'gpa',
    url:'https://www.gpaproperty.gov.hk/en/map-rent_d_result.html?id=2644'},
  {building:'91 Broadcast Drive Block A', mode:'rent', price:57800, size:2312, beds:3, floor:5, flat:'B', checked:'2026-12-14', provider:'gpa',
    url:'https://www.gpaproperty.gov.hk/en/map-rent_d_result.html?id=2645'},
  {building:'91 Broadcast Drive Block A', mode:'rent', price:58400, size:2312, beds:3, floor:8, flat:'B', checked:'2026-12-14', provider:'gpa',
    url:'https://www.gpaproperty.gov.hk/en/map-rent_d_result.html?id=2646'}
];

/* Source coordinates for buildings missing from the outline dataset. */
const PROPERTY_LOCATIONS = [
  {id:'gpa-91-broadcast-drive-a', name:'91 Broadcast Drive Block A', zh:'廣播道91號A座', area:'KC', lat:22.340519, lng:114.182692}
];

/* Ranges from the recent residential sales shown in the linked transaction records.
   Only 2026 registrations observed by 14 December are counted. The public tables are
   snapshots, so their coverage may be incomplete. Values are in HKD millions. */
const BUILDING_SALES = {
  'Dragon View Garden': {low:9.5, high:10.42, count:4, source:'https://www.28hse.com/en/estate/detail/dragon-view-garden-1050/transaction'},
  'Park Towers Tower I': {low:20.8, high:30.9, count:5, source:'https://hk.centanet.com/findproperty/en/detail/Park-Towers_DLM904?theme=buy'},
  'Victoria Centre Block 1': {low:6.87, high:10.9, count:3, source:'https://hk.centanet.com/findproperty/en/detail/Victoria-Centre_DLH967?theme=buy'},
  'Victoria Centre Block 2': {low:17.6, high:24.75, count:5, source:'https://hk.centanet.com/findproperty/en/detail/Victoria-Centre-Block-2_DLD370?theme=buy'},
  'Diva': {low:9.65, high:12.08, count:5, source:'https://hk.centanet.com/findproperty/en/transaction-detail/-_26111901560073'},
  'Merlin Garden': {low:5.16, high:7.38, count:5, source:'https://hk.centanet.com/findproperty/en/transaction-detail/-_26111601190033'},
  'Sorrento Tower 2': {low:22, high:29, count:5, source:'https://hk.centanet.com/findproperty/en/detail/Sorrento%E3%83%BBPHASE-2%E3%83%BBBlock-2_SVW893?theme=buy'},
  'The Waterfront Tower I': {low:12.8, high:54, count:5, source:'https://hk.centanet.com/findproperty/en/detail/%E6%BC%BE%E6%97%A5%E5%B1%85-1%E6%9C%9F-1%E5%BA%A7_SVE049?theme=buy'},
  'Cullinan West Tower 7': {low:8.13, high:10.9, count:4, source:'https://hk.centanet.com/findproperty/en/detail/%E5%8C%AF%E7%92%BD-5%E6%9C%9F-%E5%8C%AF%E7%92%BDIII-7%E5%BA%A7_MXM113?theme=buy'}
};

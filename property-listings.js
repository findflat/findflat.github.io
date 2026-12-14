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
    url:'https://hk.centanet.com/findproperty/en/detail/CULLINAN-WEST-Phase-5-Cullinan-West-III-TOWER-7_MXL894?theme=rent'}
];

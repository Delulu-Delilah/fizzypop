const STATES = [
  { code: 'AL', name: 'Alabama', zips: ['35203', '36104', '36602'] },
  { code: 'AK', name: 'Alaska', zips: ['99501', '99701'] },
  { code: 'AZ', name: 'Arizona', zips: ['85004', '85701', '86001'] },
  { code: 'AR', name: 'Arkansas', zips: ['72201', '72701'] },
  { code: 'CA', name: 'California', zips: ['90001', '94102', '95814'] },
  { code: 'CO', name: 'Colorado', zips: ['80202', '80903', '80302'] },
  { code: 'CT', name: 'Connecticut', zips: ['06103', '06510', '06810'] },
  { code: 'DE', name: 'Delaware', zips: ['19801', '19901'] },
  { code: 'FL', name: 'Florida', zips: ['33101', '32801', '32202'] },
  { code: 'GA', name: 'Georgia', zips: ['30303', '31201', '31401'] },
  { code: 'HI', name: 'Hawaii', zips: ['96813', '96701'] },
  { code: 'ID', name: 'Idaho', zips: ['83702', '83301', '83201'] },
  { code: 'IL', name: 'Illinois', zips: ['60601', '62701', '61602'] },
  { code: 'IN', name: 'Indiana', zips: ['46204', '46601', '47708'] },
  { code: 'IA', name: 'Iowa', zips: ['50309', '52240', '52401'] },
  { code: 'KS', name: 'Kansas', zips: ['66101', '67202', '66603'] },
  { code: 'KY', name: 'Kentucky', zips: ['40202', '40507'] },
  { code: 'LA', name: 'Louisiana', zips: ['70112', '70802', '71101'] },
  { code: 'ME', name: 'Maine', zips: ['04101', '04330', '04401'] },
  { code: 'MD', name: 'Maryland', zips: ['21201', '21740', '20850'] },
  { code: 'MA', name: 'Massachusetts', zips: ['02108', '01608', '01103'] },
  { code: 'MI', name: 'Michigan', zips: ['48226', '49503', '48933'] },
  { code: 'MN', name: 'Minnesota', zips: ['55401', '55101', '55802'] },
  { code: 'MS', name: 'Mississippi', zips: ['39201', '39530'] },
  { code: 'MO', name: 'Missouri', zips: ['63101', '64106', '65806'] },
  { code: 'MT', name: 'Montana', zips: ['59101', '59802'] },
  { code: 'NE', name: 'Nebraska', zips: ['68102', '68508'] },
  { code: 'NV', name: 'Nevada', zips: ['89101', '89501', '89701'] },
  { code: 'NH', name: 'New Hampshire', zips: ['03301', '03101', '03801'] },
  { code: 'NJ', name: 'New Jersey', zips: ['07102', '08401', '08608'] },
  { code: 'NM', name: 'New Mexico', zips: ['87102', '87501', '88001'] },
  { code: 'NY', name: 'New York', zips: ['10001', '11201', '14604'] },
  { code: 'NC', name: 'North Carolina', zips: ['27601', '28202', '27401'] },
  { code: 'ND', name: 'North Dakota', zips: ['58102', '58501'] },
  { code: 'OH', name: 'Ohio', zips: ['43215', '44114', '45202'] },
  { code: 'OK', name: 'Oklahoma', zips: ['73102', '74103', '73069'] },
  { code: 'OR', name: 'Oregon', zips: ['97204', '97401', '97702'] },
  { code: 'PA', name: 'Pennsylvania', zips: ['19103', '15222', '17101'] },
  { code: 'RI', name: 'Rhode Island', zips: ['02903', '02860', '02920'] },
  { code: 'SC', name: 'South Carolina', zips: ['29201', '29401', '29601'] },
  { code: 'SD', name: 'South Dakota', zips: ['57104', '57701'] },
  { code: 'TN', name: 'Tennessee', zips: ['37219', '38103', '37902'] },
  { code: 'TX', name: 'Texas', zips: ['77002', '75201', '78701'] },
  { code: 'UT', name: 'Utah', zips: ['84111', '84601', '84770'] },
  { code: 'VT', name: 'Vermont', zips: ['05602', '05401'] },
  { code: 'VA', name: 'Virginia', zips: ['23219', '22314', '22203'] },
  { code: 'WA', name: 'Washington', zips: ['98101', '99201', '98501'] },
  { code: 'WV', name: 'West Virginia', zips: ['25301', '26505'] },
  { code: 'WI', name: 'Wisconsin', zips: ['53202', '53703', '54301'] },
  { code: 'WY', name: 'Wyoming', zips: ['82001', '82901'] },
  { code: 'DC', name: 'District of Columbia', zips: ['20001'] },
];

function normalizeStateParam(param) {
  if (!param) return null;
  const p = String(param).trim();
  const upper = p.toUpperCase();
  const byCode = STATES.find(s => s.code === upper);
  if (byCode) return byCode;
  const byName = STATES.find(s => s.name.toUpperCase() === upper);
  if (byName) return byName;
  // partial match on name
  const byPartial = STATES.find(s => s.name.toUpperCase().startsWith(upper));
  return byPartial || null;
}

function getStateInfo(param) {
  const st = normalizeStateParam(param);
  if (!st) return null;
  return { code: st.code, name: st.name, zips: st.zips };
}

function listStates() {
  return STATES.map(s => ({ code: s.code, name: s.name }));
}

module.exports = { getStateInfo, listStates };

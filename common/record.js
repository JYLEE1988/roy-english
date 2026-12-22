const recordKey = subject => 'roy-' + subject;

function loadRecord(subject) {
  const record = JSON.parse(localStorage.getItem(recordKey(subject)) || '{"days":{}}');
  if (!record.reward) record.reward = { amount: 1000, paid: [] };
  return record;
}

function saveRecord(subject, record) {
  localStorage.setItem(recordKey(subject), JSON.stringify(record));
}

const countStamps = record => Object.values(record.days).filter(day => day.stamp).length;

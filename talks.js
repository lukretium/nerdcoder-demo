const talks = [
  { service: 'VPC', minutes: 5, title: 'Who left the NAT Gateway on all weekend?', pitch: 'Read a surprise bill like a detective. Follow the bytes from a private subnet to the internet.' },
  { service: 'IAM', minutes: 20, title: 'Access Denied, even though I said please', pitch: 'Debug one failed request with the audience. Which policy gets the last word?' },
  { service: 'Lambda', minutes: 5, title: 'My Lambda called itself. Again.', pitch: 'Spot the loop in an event diagram before the next invocation.' },
  { service: 'S3', minutes: 10, title: 'final_final_v7_REAL.zip', pitch: 'Recover yesterday’s demo from a versioned bucket after a spectacular overwrite.' },
  { service: 'Bedrock', minutes: 20, title: 'My AI intern wants admin access', pitch: 'Give an agent a coding task in AgentCore and see how little access it actually needs.' },
  { service: 'DynamoDB', minutes: 10, title: 'One hot partition and 99 bored ones', pitch: 'Design a voting app for the meetup. Then let everyone vote for the same talk.' }
];
function filterTalks(query, { fiveMinOnly = false } = {}) {
  const q = String(query ?? '').trim().toLowerCase();
  return talks.filter(t => (!fiveMinOnly || t.minutes === 5) && (t.title.toLowerCase().includes(q) || t.service.toLowerCase().includes(q)));
}
if (typeof module !== 'undefined') module.exports = { talks, filterTalks };

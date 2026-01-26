import { Script } from '../types';

export const scripts: Script[] = [
  {
    id: 'investigation',
    title: 'Request Investigation and Transparency',
    description: 'Request an official investigation into a specific incident or pattern of behavior.',
    subject: 'Request for Investigation and Transparency',
    callScript: `Hello, my name is {NAME} and I'm a constituent from {CITY}. I'm calling to request that your office investigate {INCIDENT}. I believe this matter deserves official scrutiny and transparency. I would appreciate a written response outlining what steps your office will take. Thank you for your time.`,
    emailScript: `Dear [Official Name],

My name is {NAME}, and I am a constituent from {CITY}. I am writing to formally request that your office investigate {INCIDENT}.

This matter is of significant concern to me and many others in our community. I believe it warrants official scrutiny and a transparent process to ensure accountability.

Specifically, I am asking that your office:
1. Open a formal inquiry into this matter
2. Provide public updates on the progress of any investigation
3. Ensure that all relevant documents are preserved and made available through appropriate channels

I would appreciate a written response by {DATE} outlining what steps your office will take to address this request.

Thank you for your attention to this important matter.

Sincerely,
{NAME}
{CITY}`
  },
  {
    id: 'foia',
    title: 'Request FOIA/Public Records',
    description: 'Request public records and preservation of evidence related to a matter of public interest.',
    subject: 'Public Records Request and Evidence Preservation',
    callScript: `Hello, my name is {NAME} from {CITY}. I'm calling to request public records related to {INCIDENT}. I'm also asking that your office ensure all relevant documents, communications, and evidence are preserved. Please provide information on how to submit a formal FOIA request. Thank you.`,
    emailScript: `Dear [Official Name],

My name is {NAME}, and I am a resident of {CITY}. I am writing to request public records related to {INCIDENT}.

Under applicable freedom of information laws, I am requesting:
1. All documents, correspondence, and communications related to this matter
2. Any internal memos, reports, or analyses
3. Meeting minutes and decision records

Additionally, I formally request that your office take immediate steps to preserve all evidence and documentation related to this matter. This includes electronic communications, internal documents, and any other materials that may be relevant to future inquiries.

Please provide a response within the timeframe required by law, and inform me of any fees associated with this request.

Thank you for your cooperation.

Sincerely,
{NAME}
{CITY}`
  },
  {
    id: 'oversight',
    title: 'Request Oversight Hearing',
    description: 'Request that an oversight or public hearing be held on a matter of concern.',
    subject: 'Request for Oversight Hearing',
    callScript: `Hello, my name is {NAME} and I'm calling from {CITY}. I'm requesting that your office hold a public oversight hearing on {INCIDENT}. I believe constituents deserve the opportunity to hear testimony and ask questions. Will you commit to scheduling such a hearing? Thank you.`,
    emailScript: `Dear [Official Name],

My name is {NAME}, and I am a constituent from {CITY}. I am writing to formally request that your office hold a public oversight hearing regarding {INCIDENT}.

Public hearings are essential for:
1. Ensuring transparency in government operations
2. Allowing affected parties to provide testimony
3. Creating a public record of findings
4. Demonstrating accountability to constituents

I believe this matter warrants the scrutiny that only a formal hearing can provide. Many in our community share this concern and would benefit from a public forum to address it.

I request that you schedule such a hearing by {DATE} and provide advance notice so that interested constituents may attend or submit written testimony.

Thank you for considering this request.

Sincerely,
{NAME}
{CITY}`
  },
  {
    id: 'constituent',
    title: 'Request Constituent Services Support',
    description: 'Request help from your elected official on a specific issue affecting you or your community.',
    subject: 'Constituent Services Request',
    callScript: `Hello, my name is {NAME} from {CITY}. I'm reaching out for constituent services assistance regarding {ASK}. This is affecting me and others in our community. Can your office help connect me with resources or take action on this issue? I can be reached at [your phone/email]. Thank you.`,
    emailScript: `Dear [Official Name],

My name is {NAME}, and I am a constituent from {CITY}. I am reaching out to request your office's assistance with the following matter: {ASK}.

This issue is directly affecting me and others in our community. I am hoping your office can:
1. Provide guidance on available resources
2. Help navigate relevant government processes
3. Advocate for solutions that address this concern

I have attempted to resolve this through other channels but believe your office's involvement could help move things forward.

Please let me know what information you need from me and the best way to proceed.

Thank you for your service to our community.

Sincerely,
{NAME}
{CITY}`
  },
  {
    id: 'response',
    title: 'Request Written Response and Timeline',
    description: 'Follow up on a previous contact and request a formal written response with timeline.',
    subject: 'Request for Written Response and Timeline',
    callScript: `Hello, my name is {NAME} from {CITY}. I previously contacted your office about {INCIDENT} and am following up to request a formal written response. I would like to know what actions are being taken and the expected timeline. Can I expect a response by {DATE}? Thank you.`,
    emailScript: `Dear [Official Name],

My name is {NAME}, and I am a constituent from {CITY}. I am writing to follow up on my previous communication regarding {INCIDENT}.

I am formally requesting:
1. A written response acknowledging my concerns
2. A clear explanation of what actions your office is taking or plans to take
3. A timeline for when constituents can expect updates or resolution

I believe that clear communication between elected officials and their constituents is fundamental to our democratic process. A prompt response would demonstrate your commitment to serving the people of our community.

I would appreciate receiving your response by {DATE}.

Thank you for your attention to this matter.

Sincerely,
{NAME}
{CITY}`
  },
  {
    id: 'accountability',
    title: 'General Accountability Message',
    description: 'Express concern and request accountability on a matter of public interest.',
    subject: 'Constituent Concern - Request for Accountability',
    callScript: `Hello, my name is {NAME} and I'm a constituent from {CITY}. I'm calling to express my concern about {INCIDENT} and to request accountability from your office. I believe this matter affects public trust and deserves attention. I'm asking that you take appropriate action and keep constituents informed. Thank you for listening.`,
    emailScript: `Dear [Official Name],

My name is {NAME}, and I am a constituent from {CITY}. I am writing to express my concern about {INCIDENT} and to request accountability from your office.

As an elected official, you have a responsibility to:
1. Act in the best interest of your constituents
2. Maintain transparency in your decisions and actions
3. Uphold the public trust placed in your office

I am not writing to express hostility, but rather to exercise my right as a citizen to communicate with my representatives. I believe that open dialogue between constituents and officials strengthens our democracy.

I respectfully request that you:
1. Acknowledge this concern
2. Take appropriate action to address it
3. Communicate with constituents about steps being taken

I look forward to your response.

Sincerely,
{NAME}
{CITY}`
  }
];

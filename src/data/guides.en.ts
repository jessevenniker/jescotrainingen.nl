import type { GuideCopy, FreeGuideKey } from './guides';

const msVersions = 'https://learn.microsoft.com/en-us/copilot/plan/copilot-overview';
const msData = 'https://learn.microsoft.com/en-us/copilot/plan/enterprise-data-protection';
const msPersonal = 'https://support.microsoft.com/en-us/microsoft-365-copilot/customize-how-microsoft-365-copilot-responds-to-you';
const msPrompts = 'https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-writing-prompts-in-microsoft-365-copilot';
const ap = 'https://www.autoriteitpersoonsgegevens.nl/en/current/caution-use-of-ai-chatbot-may-lead-to-data-breaches';
const act = 'https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX%3A32026R1744';
const faqEu = 'https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers';

export const guidesEn: Record<FreeGuideKey, GuideCopy> = {
  guideCopilot: {
    name: 'Copilot at work',
    title: 'Microsoft Copilot guide for work | Jesco Trainingen',
    description: 'A plain guide to Microsoft Copilot at work. Which version do you have, how do you ask a good question and what can go in? With prompts to copy.',
    h1: 'A guide to Microsoft Copilot at work',
    lead: 'Go to copilot.cloud.microsoft, sign in with your work account and give Copilot one task you have to do today anyway. Here’s how to tell which version you have, how to ask and what to check yourself.',
    teaser: 'Which version do you have, how do you start and what can go in? With four prompts to copy.',
    sections: [
      {
        id: 'strengths', h: 'What is Copilot good at?',
        blocks: [
          { t: 'p', v: 'Copilot is strong at working with your email, calendar and documents in Microsoft 365. It’s built into programs you may already use, such as Outlook, Teams and Word. If your organisation doesn’t use Microsoft 365, another AI tool is a more obvious choice.' },
          { t: 'link', v: 'You can compare all six in', to: 'guides', label: 'the guides' },
        ],
      },
      {
        id: 'version', h: 'Which version of Copilot do I have?',
        blocks: [
          { t: 'p', v: 'Microsoft has three versions for organisations. A label in the apps shows which one you’re using.' },
          { t: 'dl', v: [
            ['Copilot Chat (Basic)', 'A chat that uses information from the web. It only knows what’s in your files if you paste or upload it. In Outlook and Teams it can also use what you have open.'],
            ['Microsoft 365 Copilot (Basic)', 'The same, and you can also open Copilot in Word, Excel, PowerPoint and OneNote.'],
            ['Microsoft 365 Copilot (Premium)', 'The paid licence. Copilot can also search the email, calendar, meetings and files you have access to.'],
          ] },
          { t: 'p', v: 'If you aren’t sure, ask IT. Microsoft often changes the names, and your organisation can switch parts off.' },
        ],
      },
      {
        id: 'start', h: 'How to ask your first question',
        blocks: [
          { t: 'ol', v: [
            'Pick something you have to do today and can judge yourself, such as shortening a long text.',
            'Open Copilot and check that you’re signed in with your work account.',
            'Paste the text or add the file. Only do this if your organisation allows it.',
            'Say what you want, who it’s for and what it should look like.',
            'Read the answer. If something is off, say exactly what needs to change.',
          ] },
          { t: 'copy', h: 'A first prompt', v: 'Shorten the text below to 150 words. The reader is a colleague who knows nothing about it. Keep every date and amount, and don’t add anything that isn’t in the text.\n\n[paste your text here]' },
        ],
      },
      {
        id: 'prompts', h: 'Four prompts for an ordinary week',
        blocks: [
          { t: 'copy', h: 'Compare two proposals', v: 'Compare the two proposals in a table with price, duration, what’s included and what isn’t. If something is missing, write “not mentioned”. Then list three questions I should ask both parties.' },
          { t: 'copy', h: 'Understand a difficult text', v: 'Explain this text to someone without any background. Use short sentences. List the jargon separately and say what each term means.' },
          { t: 'copy', h: 'An Excel formula', v: 'In Excel I have a date in column A and an amount in column B. Give me a formula for the total per month and explain in two sentences what each part does.' },
          { t: 'copy', h: 'Have your own plan questioned', v: 'Read this plan as a critical colleague. Give me the five hardest questions I could get in the meeting. Don’t rewrite the plan.' },
          { t: 'link', v: 'Want to write prompts like these yourself? Read', to: 'guidePrompts', label: 'how to write a good prompt' },
        ],
      },
      {
        id: 'instructions', h: 'Explain once how you work',
        blocks: [
          { t: 'p', v: 'With custom instructions you don’t have to repeat yourself every time. In Copilot, open the settings, choose Personalization and find the Custom instructions tile. Your administrator may have switched this off.' },
          { t: 'copy', h: 'Example instruction', v: 'Answer in short, plain sentences. Start with the answer and explain afterwards. If you aren’t sure about something, say so. Don’t make up names, figures or sources.' },
        ],
      },
      {
        id: 'data', h: 'What can you put into Copilot?',
        blocks: [
          { t: 'p', v: 'Your own organisation decides that. If you sign in with a work account, Microsoft’s business terms apply. They say that your prompts and the responses aren’t used to train the foundation models.' },
          { t: 'p', v: 'That doesn’t make everything acceptable. Health, staff and customer data are also covered by privacy law and your own agreements. When Copilot looks something up on the web, different terms apply to that search.' },
          { t: 'link', v: 'No agreements yet? Start with', to: 'guidePolicy', label: 'this one-page AI policy template' },
        ],
      },
      {
        id: 'check', h: 'What do you check yourself?',
        blocks: [
          { t: 'p', v: 'Always look at names, amounts, dates and quotes. A summary can also leave out something that matters to you. So look for one point you know is in the text.' },
          { t: 'link', v: 'There’s more on this in', to: 'guideCheck', label: 'how to check AI answers in five steps' },
        ],
      },
    ],
    faq: [
      ['Is Microsoft Copilot free?', 'Copilot Chat is included with eligible Microsoft 365 business subscriptions. The version that searches your email and files needs an extra paid licence.'],
      ['Can Copilot read all my email?', 'With the paid licence, Copilot can use anything you have access to yourself, including your email. Without it, Copilot only uses what you paste, upload or have open.'],
      ['What’s the difference between Copilot and ChatGPT?', 'Both write answers using a language model. Copilot is made by Microsoft and is built into programs such as Outlook, Teams and Word. ChatGPT is made by OpenAI and stands on its own. At work, use the tool your organisation has approved.'],
      ['Why does my Copilot look different?', 'Your version, your organisation’s settings and new updates all make a difference. This guide was checked on 24 December 2026.'],
    ],
    sources: [
      ['Microsoft Learn, Copilot overview and licences', msVersions],
      ['Microsoft Learn, enterprise data protection in Copilot', msData],
      ['Microsoft Support, setting custom instructions', msPersonal],
    ],
  },
  guidePrompts: {
    name: 'Writing prompts',
    title: 'How to write prompts, with examples | Jesco Trainingen',
    description: 'How do you write a good AI prompt? Four parts, a before-and-after example and six prompts for office work to copy. For Copilot and ChatGPT.',
    h1: 'How to write a good prompt',
    lead: 'A prompt is the question or task you give to AI. A good prompt says four things: what you want, why, which information AI should use and what the answer should look like.',
    teaser: 'The four parts of a good question to AI, with six examples for office work.',
    sections: [
      {
        id: 'parts', h: 'The four parts of a prompt',
        blocks: [
          { t: 'dl', v: [
            ['Goal', 'What should AI do? “Write an invitation” is clearer than “something about the team day”.'],
            ['Context', 'Who is it for, and why now? Say what a new colleague would need to know as well.'],
            ['Source', 'Which text, figures or examples should AI use? Paste them in if that’s allowed.'],
            ['Format', 'How long, what tone, a table or an email? Also say what you don’t want.'],
          ] },
          { t: 'p', v: 'Microsoft uses the same four parts for Copilot. They also work in ChatGPT, Claude and Gemini. Only the goal is always needed. Add the rest when the answer stays too general.' },
        ],
      },
      {
        id: 'example', h: 'The same question, asked twice',
        blocks: [
          { t: 'quote', h: 'Too little to work with', v: 'Write an email about the new schedule.' },
          { t: 'copy', h: 'Something AI can use', v: 'Write an email to my team of eight. From Monday we’ll plan shifts two weeks ahead instead of one. The reason: people want to know earlier when they’re off. Two colleagues worry that swapping will get harder, so say that swapping stays possible. No more than 120 words, friendly and without office jargon.' },
          { t: 'p', v: 'The second one is longer because it contains things only you know. That’s what makes the difference.' },
        ],
      },
      {
        id: 'examples', h: 'Six prompts to copy',
        blocks: [
          { t: 'p', v: 'Replace the text in brackets. Leave out personal data if you aren’t sure it’s allowed in the tool.' },
          { t: 'copy', h: 'Make an email friendlier', v: 'Rewrite this email so it’s friendly and clear. The message must stay the same. Keep it shorter than the original.\n\n[paste your email here]' },
          { t: 'copy', h: 'Make an agenda', v: 'Make an agenda for a [45-minute] meeting about [topic]. By the end we need a decision on [decision]. Give each item a question and a time slot.' },
          { t: 'copy', h: 'Get the actions out of your notes', v: 'Find the actions in these notes. Put them in a table with who, what and when. If a name or date is missing, add a question mark.\n\n[paste your notes here]' },
          { t: 'copy', h: 'Collect ideas', v: 'Give me ten ideas for [goal]. We have [budget] and [time]. Make them different from each other and add one downside to each.' },
          { t: 'copy', h: 'Practise a conversation', v: 'Play a colleague who has doubts about [topic]. Reply in a few sentences each time and don’t give in too quickly. I’ll practise the conversation. When I write “stop”, tell me what went well and what could be better.' },
          { t: 'copy', h: 'Let AI ask first', v: 'I want to [task]. First ask me five questions you need answered to do this well. Wait for my answers before you start.' },
        ],
      },
      {
        id: 'improve', h: 'What if the answer is disappointing?',
        blocks: [
          { t: 'p', v: 'Respond as you would to a colleague. Say what needs to change.' },
          { t: 'ul', v: [
            'Too long: “Make this half as long and keep the examples.”',
            'Too general: “Only use what’s in my text.”',
            'Wrong tone: “This sounds like an advert. Write it the way you’d tell a colleague.”',
            'Wrong direction: start a new chat, so AI doesn’t carry the earlier attempt along.',
          ] },
          { t: 'link', v: 'An answer that sounds right can still be wrong. Read', to: 'guideCheck', label: 'how to check an AI answer' },
        ],
      },
      {
        id: 'template', h: 'An empty template',
        blocks: [
          { t: 'copy', h: 'Template', v: 'Goal: [what should you do?]\nContext: [who is it for and why?]\nSource: [only use this information]\nFormat: [length, tone, table or text]\nAvoid: [what don’t I want to see?]\nIf you aren’t sure about something, say so.' },
        ],
      },
    ],
    faq: [
      ['Do I have to give AI a role, such as “you are an expert”?', 'You can, but you don’t have to. It’s better to say who the text is for and what that person already knows. AI can do more with that.'],
      ['Do I have to write prompts in English?', 'No. Copilot, ChatGPT, Claude and Gemini all handle Dutch and many other languages. Say which language you want the answer in.'],
      ['How long should a prompt be?', 'As long as it takes to explain what you mean. One line is enough for a synonym. For a proposal to a client you add a few sentences.'],
      ['Can I put company information in a prompt?', 'Only if it fits your organisation’s agreements. If there aren’t any, leave out personal data and confidential documents, and ask.'],
    ],
    sources: [['Microsoft Support, getting started with Copilot prompts', msPrompts]],
  },
  guidePolicy: {
    name: 'A one-page AI policy',
    title: 'AI policy template on one page | Jesco Trainingen',
    description: 'An AI policy template you can copy and fill in. With an explanation of each part, what the EU AI Act and the Dutch privacy authority say, and tips.',
    h1: 'Write an AI policy on one page',
    lead: 'An AI policy says which tools you use, what can’t go in, who checks and who decides. Below is a template you can copy and fill in with a few colleagues.',
    teaser: 'A template to copy and fill in, with an explanation of the rules.',
    sections: [
      {
        id: 'template', h: 'AI policy template',
        blocks: [
          { t: 'p', v: 'Replace everything in brackets. Remove what doesn’t fit your organisation. A short document that’s right works better than a long one nobody reads.' },
          { t: 'copy', h: 'AI agreements at [organisation]', v: 'AI agreements at [organisation]\nVersion [date]. We’ll review it on [date]. Questions? Ask [name].\n\n1. Which tools do we use?\nFor work we use [tool] with our work account. Only use other AI tools once [name] has agreed. You’ll get an answer within [number] working days.\n\n2. What can go in?\nFine: public texts, general questions, your own ideas.\nAsk first: internal documents and minutes. Take out names.\nNever: health data, personnel files, passwords and [example from our work].\n\n3. Who checks?\nWhoever sends something is responsible for it. Check names, amounts, dates and sources. For [type of document], a second colleague always reads along.\n\n4. When do we say that we used AI?\nFor [situation, such as a report for a client]. Not needed for a spelling check.\n\n5. What don’t we use AI for?\nAI doesn’t decide about people, for example in job applications, appraisals or complaints.\n\n6. What if it goes wrong?\nDid you enter something that wasn’t allowed, or did a mistake go out? Tell [name] the same day. We’ll solve it together.' },
        ],
      },
      {
        id: 'fill-in', h: 'How to fill it in',
        blocks: [
          { t: 'ol', v: [
            'Ask the team which AI they already use, including private accounts and free tools. Agree that nobody gets into trouble for it.',
            'Choose the approved tools with a small group. Include someone from IT or privacy.',
            'For part 2, find examples from your own work. “No sensitive information” is too vague for most people.',
            'Have a privacy officer or lawyer read it, especially if you work with customer or patient data.',
            'Discuss it in a team meeting using two borderline cases. Then adjust the text.',
          ] },
          { t: 'link', v: 'Want to do this with a group? See', to: 'workgroup', label: 'the working session for an AI working group' },
        ],
      },
      {
        id: 'rules', h: 'What do the rules say?',
        blocks: [
          { t: 'p', v: 'If your organisation uses AI, Article 4 of the EU AI Act asks you to take measures that support your people’s knowledge of AI. The European Commission doesn’t prescribe a fixed form for this.' },
          { t: 'p', v: 'The Dutch data protection authority says it’s important that organisations make clear agreements about AI chatbots and tell people which data can and can’t go in. If someone enters personal data against those agreements, that’s a data breach. In many cases you have to report it.' },
          { t: 'link', v: 'There’s more about the law at', to: 'literacy', label: 'AI literacy and the AI Act' },
          { t: 'p', v: 'This template isn’t legal advice. More rules apply if you use AI for recruitment or staff appraisals, for example.' },
        ],
      },
      {
        id: 'in-use', h: 'How do you get people to use it?',
        blocks: [
          { t: 'ul', v: [
            'Put it where people already look, such as the intranet start page.',
            'Name one person people can go to with questions.',
            'Every few months, discuss one example that went well and one that didn’t.',
            'Put a review date in the calendar. Tools change quickly.',
          ] },
        ],
      },
    ],
    faq: [
      ['Is an AI policy mandatory?', 'The EU AI Act asks for AI literacy measures, but doesn’t prescribe a policy document for that. Privacy law always applies to personal data. Written agreements make it easier to comply.'],
      ['Does the works council need to be involved?', 'It may have to be, for example if an AI system could be used to monitor staff behaviour or performance. Involve the works council early and ask a lawyer if in doubt.'],
      ['Should we ban ChatGPT?', 'That’s up to you. If you ban a tool, offer an approved alternative. Otherwise people may use their own account and you won’t see it.'],
      ['Can I use this template for my organisation?', 'Yes. Copy it, adapt it and use it within your own organisation.'],
    ],
    sources: [
      ['Regulation (EU) 2026/1744, with the new text of Article 4', act],
      ['European Commission, questions and answers on AI literacy', faqEu],
      ['Dutch Data Protection Authority, AI chatbots and data breaches', ap],
    ],
  },
  guideCheck: {
    name: 'Checking AI answers',
    title: 'How to check AI answers in 5 steps | Jesco Trainingen',
    description: 'How do you know if an answer from ChatGPT or Copilot is right? Five steps to find mistakes, and how much checking suits which task.',
    h1: 'How to check AI answers in five steps',
    lead: 'Start with whatever does the most harm if it’s wrong: names, amounts, dates, quotes and sources. The five steps below show you where to look and when you can stop.',
    teaser: 'Where do you look, and how much checking suits which task?',
    sections: [
      {
        id: 'why', h: 'Why does a wrong answer sound so good?',
        blocks: [
          { t: 'p', v: 'A language model predicts which words are likely to come next. That makes an answer pleasant to read, even when the content is wrong. The tone tells you nothing about whether it’s true.' },
          { t: 'p', v: 'People also pay less attention when a system usually gets it right. Researchers call this automation bias (Parasuraman and Manzey, 2010). A fixed way of checking helps against it.' },
        ],
      },
      {
        id: 'steps', h: 'The five steps',
        blocks: [
          { t: 'ol', v: [
            'Think about what happens if it’s wrong. You don’t need to verify an idea for a team outing, but you do need to verify an amount in a quote.',
            'Mark everything you can look up: names, figures, dates, quotes, laws and sources.',
            'Look those up outside the AI tool, in the original document or on the official website.',
            'Open every source. Does it exist, and does it really say what AI claims?',
            'Look at what’s missing. Compare the answer with what you know, or ask a colleague who knows the subject.',
          ] },
        ],
      },
      {
        id: 'how-much', h: 'How much checking is enough?',
        blocks: [
          { t: 'dl', v: [
            ['Ideas and first drafts', 'Reading through is enough. You choose what to use anyway.'],
            ['A summary', 'Find three points in the original. Also check that the main decision is there.'],
            ['An email or letter to someone outside', 'Check every name, date and promise. Read the text aloud once.'],
            ['Figures and formulas', 'Work out a few rows yourself, including an empty and an odd value.'],
            ['Legal, medical or financial', 'At most, use AI to prepare your question. Have an expert judge the answer.'],
          ] },
          { t: 'p', v: 'If you don’t know enough about a subject to spot a mistake, you need someone who does. In an experiment with consultants, people using AI were more often wrong on a task that fell outside what AI could do (Dell’Acqua and colleagues, 2023).' },
        ],
      },
      {
        id: 'prompts', h: 'Prompts that make checking easier',
        blocks: [
          { t: 'copy', h: 'Show me where it says that', v: 'For each point, give the literal quote from the document it’s based on, with the page number or heading. If you can’t find it, write “not found”.' },
          { t: 'copy', h: 'Make a checklist', v: 'List every name, figure, date and reference from your answer, so I can look them up myself. Don’t judge them.' },
          { t: 'copy', h: 'Ask for the weak spots', v: 'Which parts of your answer are assumptions? What information would you need to be certain?' },
          { t: 'p', v: 'These questions help you search. The checking is still up to you, because AI can give a wrong answer to these questions too.' },
        ],
      },
      {
        id: 'mistake', h: 'You found a mistake. Now what?',
        blocks: [
          { t: 'p', v: 'Fix it yourself or ask for a new version, and check that again. Tell your colleagues too, because they probably use the same tool. If the mistake has already gone out, correct it straight away.' },
          { t: 'link', v: 'Agree beforehand where you report a mistake. That’s covered in', to: 'guidePolicy', label: 'the one-page AI policy template' },
        ],
      },
    ],
    faq: [
      ['Can I ask AI to check its own answer?', 'You can, and sometimes it finds a mistake. Don’t rely on it. It may reject a correct answer or confirm a wrong one again. Look up the important points yourself.'],
      ['Are the sources AI mentions reliable?', 'Not automatically. A source can be made up, or exist and say something else. Open the link and find the sentence that matters.'],
      ['What is an AI hallucination?', 'A hallucination is an answer that sounds convincing but is made up. AI might mention a book, law or figure that doesn’t exist, for example.'],
      ['Doesn’t checking take longer than doing it yourself?', 'Sometimes it does. If you notice that with a task, do it yourself. Use AI mainly for work you can judge quickly.'],
    ],
    sources: [
      ['Parasuraman and Manzey (2010), on trusting automation too much', 'https://doi.org/10.1177/0018720810376055'],
      ['Dell’Acqua and colleagues (2023), research with consultants', 'https://doi.org/10.2139/ssrn.4573321'],
    ],
  },
};

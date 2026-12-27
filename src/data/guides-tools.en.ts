// Sales pages for the "… in je werkdag" PDFs. Keep in step with guides-tools.nl.ts.
import type { GuideCopy, ToolGuideKey } from './guides';

const dutchOnly: [string, string] = ['Is the PDF in English?', 'No, the PDF is in Dutch only. This page is in English so you can see what it covers before you buy it for Dutch-speaking colleagues.'];
const getPdf: [string, string] = ['How do I get the PDF?', 'You pay through Stripe. The download button then appears straight away and your invoice arrives by email. The download link works for 30 days.'];

export const toolGuidesEn: Record<ToolGuideKey, GuideCopy> = {
  guideChatgpt: {
    name: 'ChatGPT',
    title: 'ChatGPT at work: a guide in Dutch | Jesco Trainingen',
    description: 'What is ChatGPT good at, and what happens to your chats? A short explanation, plus a 31-page guide in Dutch for your team as a PDF.',
    h1: 'Guide: ChatGPT in your working day',
    lead: 'ChatGPT is strong at writing, coming up with ideas and making images. This 31-page guide, written in Dutch, shows how to set it up safely and use it for email, meetings and reports.',
    teaser: 'For people who write a lot, need ideas or need images.',
    sections: [
      {
        id: 'strengths', h: 'What is ChatGPT good at?',
        blocks: [
          { t: 'p', v: 'ChatGPT is OpenAI’s AI assistant. You can use it for many things, but in an office it helps most with:' },
          { t: 'ul', v: [
            'Writing a first version of an email, news item or invitation.',
            'Collecting ideas when you’re stuck, then asking which ones are weakest.',
            'Making an image for a presentation or poster from a description.',
          ] },
        ],
      },
      {
        id: 'alternatives', h: 'When is another tool a better choice?',
        blocks: [
          { t: 'link', v: 'Do you mostly need current information with sources? Have a look at', to: 'guidePerplexity', label: 'Perplexity' },
          { t: 'link', v: 'Is your work in Outlook, Teams and Word? Then this is the more obvious choice:', to: 'guideCopilot', label: 'Microsoft Copilot' },
        ],
      },
      {
        id: 'data', h: 'Are your chats used for training?',
        blocks: [
          { t: 'dl', v: [
            ['Free, Go, Plus and Pro', 'Yes, by default. You can turn it off in the settings and keep your chat history.'],
            ['Business, Enterprise and Edu', 'Not by default.'],
          ] },
          { t: 'p', v: 'Even with the setting off, keep confidential information out of a personal account. The PDF shows where the setting is, with a screenshot.' },
        ],
      },
      {
        id: 'try', h: 'Try this first',
        blocks: [{ t: 'copy', h: 'Collect ideas and choose', v: 'Think of ten headlines for an internal message about [topic]. The readers are colleagues with little time. Then put the best three at the top and explain in one sentence each why you chose them.' }],
      },
    ],
    faq: [
      dutchOnly,
      ['What happened to my custom GPTs?', 'OpenAI ended custom GPTs on 11 December 2026. Some large organisations have until 28 February 2027. You now build a fixed helper with a project or a plugin. The guide shows how, with a template.'],
      ['Do I need a paid ChatGPT plan?', 'Not for most of the guide. Some parts, such as skills, depend on your plan. The guide says so where that applies.'],
      getPdf,
    ],
    sources: [
      ['OpenAI, what ChatGPT can do', 'https://help.openai.com/en/articles/9260256-chatgpt-capabilities-overview'],
      ['OpenAI, how your data is used', 'https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance'],
      ['OpenAI, the end of custom GPTs', 'https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq'],
    ],
  },
  guideClaude: {
    name: 'Claude',
    title: 'Claude at work: a guide in Dutch | Jesco Trainingen',
    description: 'Why Claude is useful for long documents and finished files, and what happens to your chats. With a 31-page guide in Dutch for your team as a PDF.',
    h1: 'Guide: Claude in your working day',
    lead: 'Claude is strong at long documents, careful writing and making complete files. This 31-page guide, written in Dutch, shows how to set it up safely and use it for email, meetings and reports.',
    teaser: 'For people who work with long documents or want a finished file.',
    sections: [
      {
        id: 'strengths', h: 'What is Claude good at?',
        blocks: [
          { t: 'p', v: 'Claude is Anthropic’s AI assistant. You notice the difference most when there’s a pile of text on your desk:' },
          { t: 'ul', v: [
            'Going through a long report or policy document and asking specific questions about it.',
            'Rewriting a text without shifting its meaning.',
            'Making a Word document, Excel file, presentation or PDF you can download.',
          ] },
        ],
      },
      {
        id: 'alternatives', h: 'When is another tool a better choice?',
        blocks: [
          { t: 'link', v: 'Do you mainly want to make images or collect ideas quickly? Have a look at', to: 'guideChatgpt', label: 'ChatGPT' },
          { t: 'link', v: 'Does your organisation use Gmail and Google Drive? Then this fits better:', to: 'guideGemini', label: 'Gemini' },
        ],
      },
      {
        id: 'data', h: 'Are your chats used for training?',
        blocks: [
          { t: 'dl', v: [
            ['Free, Pro, Max and Ultra', 'Only if the switch for it is on. Check this yourself in the privacy settings.'],
            ['Team and Enterprise', 'Not by default.'],
          ] },
          { t: 'p', v: 'Incognito chats aren’t used to improve Claude. Even so, confidential information doesn’t belong in a personal account. The PDF shows which switch to look for.' },
        ],
      },
      {
        id: 'try', h: 'Try this first',
        blocks: [{ t: 'copy', h: 'Question a long document', v: 'Read the attached document. Make a table with three columns: the decision, who has to carry it out and the page it’s on. If there’s no name or page, write “not mentioned”.' }],
      },
    ],
    faq: [
      dutchOnly,
      ['Can the free version of Claude make files too?', 'Yes. Anthropic says all plans can do this, including Free. Every plan does have a usage limit.'],
      ['Which language are the screenshots in?', 'The Claude screens are in English. The Dutch text explains what each button means.'],
      getPdf,
    ],
    sources: [
      ['Anthropic, create and edit files with Claude', 'https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude'],
      ['Anthropic, upload files to Claude', 'https://support.claude.com/en/articles/8241126-upload-files-to-claude'],
      ['Anthropic, your privacy settings', 'https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings'],
    ],
  },
  guideGemini: {
    name: 'Gemini',
    title: 'Gemini at work: a guide in Dutch | Jesco Trainingen',
    description: 'How Google Gemini works with Gmail, Drive and Docs, and what Google does with your chats. With a 31-page guide in Dutch for your team as a PDF.',
    h1: 'Guide: Gemini in your working day',
    lead: 'Gemini is strong at searching Google and working with Gmail, Drive and Docs. This 31-page guide, written in Dutch, shows how to set it up safely and use it for email, meetings and reports.',
    teaser: 'For people who work with Gmail, Google Drive and Docs.',
    sections: [
      {
        id: 'strengths', h: 'What is Gemini good at?',
        blocks: [
          { t: 'p', v: 'Gemini is Google’s AI assistant. It’s most useful when your work is already in Google:' },
          { t: 'ul', v: [
            'Finding and summarising emails about one topic in Gmail.',
            'Adding a file from Google Drive without downloading it first.',
            'Looking something up on Google and asking follow-up questions.',
          ] },
          { t: 'p', v: 'For this you need to connect Google Workspace to Gemini. Your administrator may have turned that off.' },
        ],
      },
      {
        id: 'alternatives', h: 'When is another tool a better choice?',
        blocks: [
          { t: 'link', v: 'Does your organisation use Outlook and Teams? Then this fits better:', to: 'guideCopilot', label: 'Microsoft Copilot' },
          { t: 'link', v: 'Do you want to see the sources with every answer? Have a look at', to: 'guidePerplexity', label: 'Perplexity' },
        ],
      },
      {
        id: 'data', h: 'What does Google do with your chats?',
        blocks: [
          { t: 'dl', v: [
            ['Personal account, free or paid', 'Google can use chats to improve its AI, and people may review some of them. You can limit this in the settings.'],
            ['Work account through Google Workspace', 'Google says your chats aren’t used to train AI outside your organisation without permission.'],
          ] },
          { t: 'p', v: 'Google itself asks you not to enter confidential information in the personal version. So use your work account for work.' },
        ],
      },
      {
        id: 'try', h: 'Try this first',
        blocks: [{ t: 'copy', h: 'Search back through your email', v: 'Search Gmail for emails from the past two weeks about [topic]. List what was agreed, by whom and on which date. List the questions that are still open separately.' }],
      },
    ],
    faq: [
      dutchOnly,
      ['What happened to my Gems?', 'Google is replacing Gems with skills. Gems were removed from personal accounts on 17 December 2026. Work accounts follow in 2027. The guide shows how to make a skill.'],
      ['Is Gemini Notebook the same as NotebookLM?', 'Yes, NotebookLM is now called Gemini Notebook. The guide explains how to keep sources about one topic together.'],
      getPdf,
    ],
    sources: [
      ['Google, connect Workspace to Gemini', 'https://support.google.com/gemini/answer/15229592?hl=en'],
      ['Google, Gemini Apps privacy', 'https://support.google.com/gemini/answer/13594961?hl=en'],
      ['Google, privacy of AI in Workspace', 'https://support.google.com/a/answer/15706919?hl=en'],
      ['Google, from Gems to skills', 'https://support.google.com/gemini/answer/18560919?hl=en'],
    ],
  },
  guideMistral: {
    name: 'Mistral Vibe',
    title: 'Mistral Vibe (Le Chat): a guide in Dutch | Jesco Trainingen',
    description: 'Mistral Vibe, formerly Le Chat, is an AI assistant from France. See what it’s good at, with a 31-page guide in Dutch for your team as a PDF.',
    h1: 'Guide: Mistral Vibe in your working day',
    lead: 'Mistral Vibe is a European alternative, strong at connections and fixed ways of working. Until May 2026 it was called Le Chat. This 31-page guide, written in Dutch, shows how to set it up safely and use it at work.',
    teaser: 'For people who want a European provider, with connections and fixed ways of working.',
    sections: [
      {
        id: 'strengths', h: 'What is Mistral Vibe good at?',
        blocks: [
          { t: 'p', v: 'Vibe is the AI assistant from the French company Mistral. Choose it if you prefer a European provider, and for work that keeps coming back:' },
          { t: 'ul', v: [
            'Recording a fixed way of working in a skill, for example for your minutes.',
            'Connecting to Gmail, Google Drive, SharePoint, Slack and other tools.',
            'Having it carry out a task with several steps, while you approve along the way.',
          ] },
        ],
      },
      {
        id: 'alternatives', h: 'When is another tool a better choice?',
        blocks: [
          { t: 'link', v: 'Do you mostly work with long documents? Have a look at', to: 'guideClaude', label: 'Claude' },
          { t: 'link', v: 'Does your organisation already have Microsoft 365? Then this is often the shortest route:', to: 'guideCopilot', label: 'Microsoft Copilot' },
        ],
      },
      {
        id: 'data', h: 'Are your chats used for training?',
        blocks: [
          { t: 'dl', v: [
            ['Free, Pro and Student', 'It may be on. Turn it off yourself in the admin panel or in the app.'],
            ['Team', 'Ask your administrator to check the setting.'],
            ['Enterprise', 'Not by default.'],
          ] },
          { t: 'p', v: 'A European provider doesn’t take over your own responsibility. Confidential information doesn’t belong in a personal account here either.' },
        ],
      },
      {
        id: 'try', h: 'Try this first',
        blocks: [{ t: 'copy', h: 'Record a fixed way of working', v: 'Every week I make an overview of [topic]. Ask me five questions about how I do that now, one at a time. Then write down a fixed way of working in no more than eight steps, with the headings that come back every time.' }],
      },
    ],
    faq: [
      dutchOnly,
      ['Is Mistral Vibe the same as Le Chat?', 'Yes. Mistral renamed Le Chat to Vibe in May 2026. Your account, chats and settings moved with it. You still sign in at chat.mistral.ai.'],
      ['Where are my Le Chat Agents?', 'Mistral replaced them with Skills. The guide shows how to make one, with an example for minutes.'],
      getPdf,
    ],
    sources: [
      ['Mistral, about Vibe', 'https://mistral.ai/products/vibe/'],
      ['Mistral, from Le Chat to Vibe', 'https://docs.mistral.ai/vibe/overview'],
      ['Mistral, turning off training on your data', 'https://help.mistral.ai/en/articles/455207-can-i-opt-out-of-my-input-or-output-data-being-used-for-training'],
    ],
  },
  guidePerplexity: {
    name: 'Perplexity',
    title: 'Perplexity at work: a guide in Dutch | Jesco Trainingen',
    description: 'Perplexity finds current information and shows its sources. See when to choose it, with a 31-page guide in Dutch for your team as a PDF.',
    h1: 'Guide: Perplexity in your working day',
    lead: 'Perplexity is strong at finding current information, with sources you can click. This 31-page guide, written in Dutch, shows how to set it up safely, ask good search questions and check the sources.',
    teaser: 'For people who look things up a lot and want to see where an answer comes from.',
    sections: [
      {
        id: 'strengths', h: 'What is Perplexity good at?',
        blocks: [
          { t: 'p', v: 'Perplexity is a search engine with AI. You ask a question, it searches the web and adds numbered sources to the answer. That helps with:' },
          { t: 'ul', v: [
            'Finding out what changed recently, such as a rule or a price.',
            'Comparing products or services, with a source for each point.',
            'Making a first overview of what’s known about a topic.',
          ] },
          { t: 'p', v: 'Always open the sources. A summary can say something different from the page it refers to.' },
        ],
      },
      {
        id: 'alternatives', h: 'When is another tool a better choice?',
        blocks: [
          { t: 'link', v: 'Do you mainly want to write or make images? Have a look at', to: 'guideChatgpt', label: 'ChatGPT' },
          { t: 'link', v: 'Do you already have the document and want to work through it? Then this fits better:', to: 'guideClaude', label: 'Claude' },
        ],
      },
      {
        id: 'data', h: 'Are your questions used for training?',
        blocks: [
          { t: 'dl', v: [
            ['Free, Pro and Max', 'Yes, by default. You can turn it off in the settings. That only applies to new questions.'],
            ['Enterprise Pro and Enterprise Max', 'No.'],
          ] },
          { t: 'p', v: 'A search question can be confidential too, for example if it contains a client’s name. Leave those names out. The PDF shows where to find the setting.' },
        ],
      },
      {
        id: 'try', h: 'Try this first',
        blocks: [{ t: 'copy', h: 'Search with sources you trust', v: 'Which rules currently apply in the Netherlands to [topic]? Only use pages from the government and regulators. Add the link and the date of the page to each point. If you can’t find something, say so.' }],
      },
    ],
    faq: [
      dutchOnly,
      ['What’s the difference between Perplexity and Google?', 'Google mainly gives you a list of pages. Perplexity writes an answer and shows which pages it used. You still have to open those sources yourself.'],
      ['Can I copy a source from Perplexity without checking?', 'No, open it first. Check that the page exists, that it says what Perplexity claims and how old the information is.'],
      getPdf,
    ],
    sources: [
      ['Perplexity, how it works', 'https://www.perplexity.ai/help-center/en/articles/10352895-how-does-perplexity-work'],
      ['Perplexity, which data is collected', 'https://www.perplexity.ai/help-center/en/articles/11564572-data-collection-at-perplexity'],
    ],
  },
};

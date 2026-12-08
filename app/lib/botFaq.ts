export interface BotFaqEntry {
  id: string;
  label: string;
  keywords: string[];
  answer: string;
}

export const BOT_FAQS: BotFaqEntry[] = [
  {
    id: 'services',
    label: 'Services & Stack',
    keywords: ['service', 'services', 'offer', 'build', 'develop', 'what do you do', 'work', 'kya karte'],
    answer:
      'Zyrodev builds end-to-end Web platforms (Next.js, React, Node.js), Mobile apps (Flutter, React Native, Swift, Kotlin), UI/UX design systems, and custom AI/ML pipelines (RAG, OCR, predictive analytics, chatbots).',
  },
  {
    id: 'timelines',
    label: 'Project Timelines',
    keywords: ['time', 'timeline', 'long', 'weeks', 'months', 'duration', 'fast', 'deadline', 'kitna time', 'kab tak'],
    answer:
      'Timelines are flexible based on scope — typically anywhere from 2 weeks to 20+ weeks for full-scale platforms. Book a quick call and we can map out a realistic milestone plan for your build.',
  },
  {
    id: 'pricing',
    label: 'Pricing & Quotes',
    keywords: ['price', 'pricing', 'cost', 'budget', 'quote', 'fee', 'fees', 'charge', 'charges', 'kitna paisa', 'rate'],
    answer:
      'Every project is custom-scoped based on features, integrations, and timeline. We work with clear milestone-based payments — book a call for a tailored estimate.',
  },
  {
    id: 'mobile',
    label: 'Mobile Apps',
    keywords: ['mobile', 'app', 'android', 'ios', 'flutter', 'react native', 'play store', 'app store'],
    answer:
      'We have engineered 18+ mobile applications across Flutter, React Native, and native Android/iOS — including e-commerce, telematics, healthcare, and fintech apps launched on Google Play and the App Store.',
  },
  {
    id: 'web',
    label: 'Web Development',
    keywords: ['web', 'website', 'webapp', 'saas', 'nextjs', 'react', 'ecommerce', 'shopify', 'portal'],
    answer:
      'We have delivered 37+ web platforms ranging from SaaS dashboards and marketplaces (like TutorSolve) to corporate portals (BeanHR) and high-traffic storefronts (Lal Sweets).',
  },
  {
    id: 'ai',
    label: 'AI & ML Solutions',
    keywords: ['ai', 'ml', 'machine learning', 'ocr', 'rag', 'chatbot', 'llm', 'automation', 'predictive', 'analytics'],
    answer:
      'Our AI/ML work spans prescription & document OCR (MediScan), RAG semantic search, CAD processing, predictive analytics, and multilingual chat/voice agents.',
  },
  {
    id: 'process',
    label: 'How We Work',
    keywords: ['process', 'start', 'agreement', 'contract', 'milestone', 'revision', 'ip', 'ownership', 'code'],
    answer:
      'We start with a discovery call, lock scope in a clear milestone agreement (with structured revision rounds), and transfer 100% of custom source code & design rights on final payment.',
  },
  {
    id: 'support',
    label: 'Post-Launch Support',
    keywords: ['support', 'maintenance', 'bug', 'after launch', 'retainer', 'update', 'hosting'],
    answer:
      'Every launch includes a dedicated post-launch bug-fix window, and ongoing feature updates or server maintenance can be arranged via a flexible monthly retainer.',
  },
  {
    id: 'team',
    label: 'Team & Location',
    keywords: ['who', 'team', 'founder', 'ankit', 'devanshu', 'where', 'location', 'chennai', 'iit', 'india', 'timezone'],
    answer:
      'Zyrodev is led by co-founders Ankit (CEO) and Devanshu Bhatnagar (CTO), operating from IIT Madras, Chennai, India — and working seamlessly across global timezones.',
  },
  {
    id: 'contact',
    label: 'Schedule a Call',
    keywords: ['call', 'meeting', 'book', 'schedule', 'talk', 'connect', 'contact', 'email', 'phone'],
    answer:
      'You can pick any date and time in your own local timezone using our Book a Call scheduler — we will email you a calendar invite and meeting link right away.',
  },
];

export const BOT_FALLBACK_REPLY =
  'For any further details or a custom walkthrough of your requirements, please book a call with our team!';

export function matchBotReply(input: string): { answer: string; matched: boolean } {
  const normalized = input.toLowerCase().trim();
  if (!normalized) {
    return { answer: BOT_FALLBACK_REPLY, matched: false };
  }

  let bestEntry: BotFaqEntry | null = null;
  let bestScore = 0;

  for (const entry of BOT_FAQS) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (normalized.includes(kw)) {
        // Multi-word phrase matches weigh slightly more than single short words
        score += kw.includes(' ') ? 2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry && bestScore > 0) {
    return { answer: bestEntry.answer, matched: true };
  }

  return { answer: BOT_FALLBACK_REPLY, matched: false };
}

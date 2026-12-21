import type { LegalContent } from "./types";

const en: LegalContent = {
  terms: {
    title: "Terms and conditions",
    description: "Terms of use for Mistique Tarot and the Mistique+ subscription: account, payments, renewal, cancellation and withdrawal.",
    intro: [
      "These terms govern your use of {site} and the web app {app} (together, “Mistique”), provided by {company}. By using Mistique you accept these terms. Take your time reading them: we wrote them to be understood.",
    ],
    sections: [
      {
        h: "What Mistique is",
        blocks: [
          "Mistique is an everyday tarot app: card of the day, questions and spreads, a journal, the meanings of all 78 cards and historical decks. It runs in your browser, nothing to download.",
          "Cards are shuffled on our server using cryptographic randomness. The meanings are hand-written.",
        ],
      },
      {
        h: "Entertainment, not professional advice",
        blocks: [
          "Mistique is **entertainment and a tool for personal reflection**. Readings don't predict the future and are not a substitute for medical, psychological, legal or financial advice from a professional. Don't make important decisions based on them alone.",
          "If you're going through a hard time, talk to someone you trust or to a professional.",
        ],
      },
      {
        h: "Minimum age",
        blocks: [
          "You must be at least 16 to use Mistique. To subscribe to Mistique+ you must be of legal age or have permission from your parent or legal guardian.",
        ],
      },
      {
        h: "Your account",
        blocks: [
          "You can sign in with Google or with email and password. Keep your login details safe: anything done from your account is considered done by you. If you think someone has accessed it, [write to us](@contact).",
          "You can delete your account at any time from the app. When you do, we delete your data (see the [privacy policy](@privacy)) and, if you have Mistique+, we also cancel your subscription.",
        ],
      },
      {
        h: "Free plan and Mistique+",
        blocks: [
          "Mistique is free, with some limits. **Mistique+** is a paid monthly or yearly subscription that removes those limits and adds features such as every spread, the detailed reading and the historical decks. What each plan includes is explained in the app before you pay.",
          {
            list: [
              "**Price.** You'll see the final price, including applicable taxes, before you confirm payment.",
              "**Payment.** Payments are processed by Stripe. We never see or store your card details.",
              "**Free trial.** The yearly plan may include a few free trial days for people who haven't had a subscription before. If you don't cancel before it ends, the subscription starts and the first period is charged. We tell you this when you subscribe.",
              "**Automatic renewal.** Your subscription renews at the end of each period and the same amount is charged until you cancel.",
              "**Cancellation.** You can cancel at any time under You → Mistique+. You keep Mistique+ until the end of the period you've paid for and you won't be charged again.",
              "**Price changes.** If we change the price, we'll let you know in advance and the new price will only apply from your next renewal. You can cancel before then if it doesn't suit you.",
            ],
          },
        ],
      },
      {
        h: "Right of withdrawal",
        blocks: [
          "If you live in the European Union, you have **14 calendar days** from the date of purchase to withdraw from Mistique+ without giving any reason.",
          "When you subscribe, you ask us to start the service straight away. So if you withdraw within that period, we'll refund what you paid minus the share for the time you've already used Mistique+. Nothing is charged during the free trial.",
          "To withdraw, write to [{email}](mailto:{email}) from your account's email saying that you want to withdraw. We'll refund you within 14 days, using the same payment method.",
        ],
      },
      {
        h: "Acceptable use",
        blocks: [
          "We ask you to use Mistique sensibly. In particular, you may not:",
          {
            list: [
              "use it for illegal purposes or to harass or impersonate other people;",
              "try to access accounts or data that aren't yours, or get around the free plan's limits;",
              "copy content in bulk, automatically or for another service;",
              "overload, attack or try to take apart the service or its code.",
            ],
          },
          "If someone seriously breaks these rules, we may suspend or close their account. If that's you, we'll explain why and you'll be able to respond.",
        ],
      },
      {
        h: "Intellectual property",
        blocks: [
          "Mistique's texts, design, code, original decks (Celeste and Classic), brand and logo belong to {company} or are used under licence. You can use them within the app and share your cards with the tools it provides, but you may not copy or distribute them for other purposes.",
          "The historical decks are reproductions of public-domain works from the Bibliothèque nationale de France (Gallica) and Wikimedia Commons, compiled by Tarotarium.",
          "What you write in your journal is yours. We only store it to show it to you.",
        ],
      },
      {
        h: "Availability and changes to the service",
        blocks: [
          "We work to keep Mistique running at all times, but there may be interruptions for maintenance, faults or reasons beyond our control. We'll keep improving the app and will sometimes change or remove features. If a change significantly reduces what you pay for with Mistique+, we'll tell you and you'll be able to cancel at no cost.",
        ],
      },
      {
        h: "Liability",
        blocks: [
          "We are liable for Mistique as provided by law. We are not responsible for decisions you make based on readings or for indirect damage. Nothing in these terms limits your statutory rights as a consumer or our liability for wilful misconduct or gross negligence.",
        ],
      },
      {
        h: "Changes to these terms",
        blocks: [
          "If we make significant changes to these terms, we'll let you know in the app or by email before they apply. If you don't agree, you can cancel Mistique+ and delete your account.",
        ],
      },
      {
        h: "Governing law and complaints",
        blocks: [
          "These terms are governed by Spanish law. If you are a consumer, you keep the protection of the mandatory rules of your country of residence and can bring proceedings in the courts where you live.",
          "If you have any problem, please write to us first at [{email}](mailto:{email}): almost everything can be sorted out by talking. You can also contact the consumer authorities in your country.",
        ],
      },
    ],
  },

  privacy: {
    title: "Privacy policy",
    description: "What data Mistique Tarot processes, why, who it shares it with, how long it keeps it and how to exercise your rights.",
    intro: [
      {
        note: [
          "We only ask for what Mistique needs to work.",
          "We don't sell your data or use it for advertising.",
          "Your date of birth is optional, and you can delete it whenever you like.",
          "You can delete your account and your data at any time from the app.",
          "Analytics, on the website and in the app, is only turned on if you accept it.",
        ],
      },
      "This policy explains how we handle your data when you visit {site} and when you use the web app {app}.",
    ],
    sections: [
      {
        h: "Data controller",
        blocks: [{ owner: true }, "For any question about your data, write to us at [{email}](mailto:{email})."],
      },
      {
        h: "What data we process",
        blocks: [
          {
            list: [
              "**When you visit the website:** technical connection data (IP address, browser, pages visited). If you accept analytics, also which pages you view and which buttons you tap, which we measure with Google Analytics through Google Tag Manager.",
              "**When you use the app:** your email, the name you choose (or the one on your Google account) and a user ID; your preferences (language, time zone, deck); your spreads and the questions you type, your journal notes and your mood; and your activity (streak and statistics).",
              "**The welcome questions**, which are optional and can be skipped: what brings you to Mistique, how much you know about tarot and how you heard about us. We store your answers in your account to order your reading topics and suggest the guide to beginners, and for aggregated statistics.",
              "**The app activity log**, only if you accept analytics: which screens you view and what you do on them (revealing your card, doing a spread, opening Mistique+…), how long each visit lasts, your type of device and operating system, your language, whether you use the website installed as an app, and where you came from (the link's utm parameters and the referring website). It's stored in your account, in Firebase (Google Cloud), to produce usage statistics and improve Mistique.",
              "**Your date of birth**, if you give it to us: we store it in your account to work out your sign and your birth cards, and you can delete it at any time from the app.",
              "**If you subscribe to Mistique+:** Stripe processes your payment details. We only receive the customer ID, the plan, its status and its dates, and the amount and date of each charge or refund, never your card.",
              "**If you sign up for the newsletter:** your email, your language, the date and proof of your consent.",
              "**If you write to us:** your email, your name and whatever you tell us, including feedback you send from the app.",
            ],
          },
        ],
      },
      {
        h: "Why we use it and on what legal basis",
        blocks: [
          {
            table: [
              ["Purpose", "Legal basis"],
              ["Providing the service and managing your account", "Performance of a contract (Art. 6(1)(b) GDPR)"],
              ["Ordering your reading topics and suggesting the guide based on your welcome answers", "Performance of a contract (Art. 6(1)(b))"],
              ["Charging for Mistique+ and meeting tax and accounting obligations", "Contract and legal obligation (Art. 6(1)(b) and (c))"],
              ["Measuring use of the website and the app (Google Analytics and the app activity log)", "Your consent (Art. 6(1)(a)), which you can withdraw at any time"],
              ["Aggregated app usage statistics, security and abuse prevention", "Legitimate interest in improving and protecting the service (Art. 6(1)(f))"],
              ["Sending you the newsletter", "Your consent (Art. 6(1)(a))"],
              ["Replying to your messages", "Your request and our legitimate interest in helping you (Art. 6(1)(f))"],
            ],
          },
          "We don't make automated decisions that significantly affect you, and we don't build profiles for advertising. Your card of the day is drawn at random; it doesn't depend on your data.",
        ],
      },
      {
        h: "Who we share it with",
        blocks: [
          "To run Mistique we rely on these providers, who process data on our behalf under contracts that protect it:",
          {
            list: [
              "**Google** (Firebase: sign-in, database, servers and the app activity log; Google Analytics; and Google Tag Manager, which only loads if you accept analytics and loads the other measurement tools according to what you accept).",
              "**Stripe** (Mistique+ payments).",
              "**Vercel** (hosting for the website and the app).",
              "**PostHog** (app usage statistics, with servers in the European Union).",
            ],
          },
          "**Advertising:** we don't currently use any advertising platform. If we ever run campaigns (for example on Meta, TikTok or Google Ads), the platform will only receive data if you accept advertising cookies: what you do on the website and in the app (signing up, starting a payment, paying) and an identifier for your account. We'll name it here before turning it on.",
          "We will also disclose data to the authorities when the law requires it. We never sell your data.",
        ],
      },
      {
        h: "International transfers",
        blocks: [
          "Some of these providers are based in the United States or may access data from there. In those cases, the transfer is covered by the EU-US Data Privacy Framework or by the standard contractual clauses approved by the European Commission.",
        ],
      },
      {
        h: "How long we keep it",
        blocks: [
          {
            list: [
              "**Account and content:** for as long as you have an account. When you delete it, we delete your data; backups are refreshed regularly.",
              "**App activity log:** 400 days, or less if you delete your account sooner. After that, only aggregated figures remain, with no personal data.",
              "**Welcome answers and date of birth:** for as long as you have an account. You can delete your date of birth sooner from the app.",
              "**Billing data:** for as long as the law requires (in Spain, up to six years).",
              "**Newsletter:** until you unsubscribe.",
              "**Messages:** for as long as needed to help you and, after that, for as long as any liability could arise.",
              "**Cookies:** as set out in the [cookie policy](@cookies).",
            ],
          },
        ],
      },
      {
        h: "Your rights",
        blocks: [
          "You can ask us to access, correct or delete your data, to transfer it to another service (portability), to restrict its use or to object to it, and you can withdraw any consent you've given at any time, without affecting what came before.",
          "You can withdraw your consent to analytics at any time: in the app, under “Settings → Analytics cookies”, and on this website, with “Cookie settings” at the bottom of every page.",
          "Write to [{email}](mailto:{email}) from your account's email or telling us how to identify you. We'll reply within one month at the latest. You can do many things yourself in the app, such as correcting your name or deleting your account.",
          "If you think we haven't handled your data properly, you can complain to the Spanish Data Protection Agency ([aepd.es](https://www.aepd.es)) or to the authority in your country.",
        ],
      },
      {
        h: "Children",
        blocks: [
          "Mistique is not aimed at children under 16. If we find out we've received data from someone under that age without their parents' permission, we'll delete it.",
        ],
      },
      {
        h: "Security",
        blocks: [
          "All connections are encrypted (HTTPS). Our database rules stop other people from seeing your spreads or your journal, and payments are processed by Stripe, which meets the PCI-DSS standard.",
        ],
      },
      {
        h: "Changes to this policy",
        blocks: [
          "If we change it significantly, we'll let you know in the app or by email. The date of the last update is at the top of this page.",
        ],
      },
    ],
  },

  cookies: {
    title: "Cookie policy",
    description: "Which cookies and local storage the Mistique Tarot website and app use, what they're for and how to change your preferences.",
    intro: [
      "Cookies are small files a website saves in your browser. Similar technologies, such as local storage, do the same job. Here we explain which ones we use and how you can decide about them.",
    ],
    sections: [
      {
        h: "What we use on this website",
        blocks: [
          {
            table: [
              ["Name", "Who", "Purpose", "Duration", "Type"],
              ["mistique_consent", "Mistique", "Remember what you choose about cookies", "12 months", "Necessary"],
              ["mistique_lang (local storage)", "Mistique", "Remember your language", "Until you delete it", "Necessary"],
              ["mistique_offer (session storage)", "Mistique", "Not show you the launch offer again during the same visit", "Until you close the tab", "Necessary"],
              ["mistique_utm (session storage)", "Mistique", "Remember, during your visit, the campaign you arrived from (utm parameters) so it can be passed on to the app", "Until you close the tab", "Analytics"],
              ["_ga", "Google Analytics", "Tell visitors apart anonymously", "2 years", "Analytics"],
              ["_ga_<ID>", "Google Analytics", "Keep track of the visit", "2 years", "Analytics"],
            ],
          },
          "Google Tag Manager only loads if you accept analytics. It doesn't set cookies: it loads Google Analytics and, if you also accept advertising, any advertising tools that are active.",
          "We don't currently use advertising cookies. If we ever turn on an advertising platform, its cookies (for example _fbp from Meta, _ttp from TikTok or _gcl_au from Google Ads) will appear in this table and will only be set if you accept advertising.",
        ],
      },
      {
        h: "What we use in the app",
        blocks: [
          {
            table: [
              ["Name", "Who", "Purpose", "Duration", "Type"],
              ["Firebase session (local storage)", "Google Firebase", "Keep you signed in", "Until you sign out", "Necessary"],
              ["Preferences (local storage)", "Mistique", "Language, settings and a copy of your date of birth so it's available instantly (deleted when you sign out)", "Until you delete it", "Necessary"],
              ["mistique_launch (session storage)", "Mistique", "Remember, during your visit, where you came from and the plan you chose on the website", "Until you close the tab", "Necessary"],
              ["mistique_checkout (session storage)", "Mistique", "Remember the purchase in progress while you pay on Stripe", "Until you close the tab", "Necessary"],
              ["_ga, _ga_<ID>", "Google Analytics", "Usage statistics", "2 years", "Analytics"],
              ["ph_*", "PostHog", "Usage statistics", "1 year", "Analytics"],
            ],
          },
          "When you pay for Mistique+, we take you to Stripe's secure page, which uses its own cookies to process the payment and prevent fraud.",
          "If you accept analytics, the app also loads Google Tag Manager (which sets no cookies of its own) and keeps a log of what you do in it in your account, as explained in the [privacy policy](@privacy). You can withdraw it under “Settings → Analytics cookies”.",
        ],
      },
      {
        h: "Third-party cookies",
        blocks: [
          "Google, Stripe and PostHog explain their cookies in their own policies: [Google](https://policies.google.com/technologies/cookies), [Stripe](https://stripe.com/cookies-policy/legal) and [PostHog](https://posthog.com/privacy).",
        ],
      },
      {
        h: "How to change your preferences",
        blocks: [
          "You can accept, reject or customise cookies at any time with the button on this page or with “Cookie settings” at the bottom of every page. Withdrawing consent doesn't affect anything processed before.",
          { cookieButton: true },
          "You can also delete or block cookies in your browser: [Chrome](https://support.google.com/chrome/answer/95647), [Firefox](https://support.mozilla.org/kb/clear-cookies-and-site-data-firefox), [Safari](https://support.apple.com/guide/safari/sfri11471/mac) and [Edge](https://support.microsoft.com/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09). If you block the necessary ones, some parts may not work.",
        ],
      },
      {
        h: "How long your choice lasts",
        blocks: [
          "We keep your choice for 12 months. After that, or if we change the cookies we use, we'll ask you again.",
        ],
      },
    ],
  },

  legal: {
    title: "Legal notice",
    description: "Owner details for Mistique Tarot and terms of use for this website.",
    intro: [
      "In accordance with Spanish Law 34/2002 on information society services and electronic commerce (LSSI-CE), these are the details of the owner of {site}.",
    ],
    sections: [
      {
        h: "Owner",
        blocks: [{ owner: true }],
      },
      {
        h: "Purpose",
        blocks: [
          "This website presents {brand} and gives access to its web app, {app}. Use of the app and of the Mistique+ subscription is governed by the [terms and conditions](@terms).",
        ],
      },
      {
        h: "Use of the website",
        blocks: [
          "By browsing this website you agree to use it lawfully and respectfully, without harming how it works or the rights of others.",
        ],
      },
      {
        h: "Intellectual and industrial property",
        blocks: [
          "The texts, design, code, brand and logo of this website belong to {company} or are used under licence. Reproducing or distributing them without permission is prohibited, except for personal use. The historical decks shown are reproductions of public-domain works (Bibliothèque nationale de France, Wikimedia Commons, Tarotarium).",
        ],
      },
      {
        h: "Links",
        blocks: ["This website may include links to third-party sites. We don't control their content and are not responsible for it."],
      },
      {
        h: "Liability",
        blocks: [
          "The content of this website is for information and entertainment. We take care to keep it accurate and available, but we can't guarantee there will be no errors or interruptions.",
        ],
      },
      {
        h: "Personal data and cookies",
        blocks: [
          "How we handle your data is explained in the [privacy policy](@privacy), and cookies in the [cookie policy](@cookies).",
        ],
      },
      {
        h: "Governing law",
        blocks: ["This legal notice is governed by Spanish law. For any question, write to us at [{email}](mailto:{email})."],
      },
    ],
  },
};

export default en;

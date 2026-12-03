// All visible text of the app. Add a new language by adding a new key here.

export const translations = {
  so: {
    appName: "Somali Tour Guide",
    subtitle: "Kaaliyaha safarka iyo nasashada Soomaaliya",
    newChat: "Wada-hadal cusub",
    languageLabel: "Luuqadda",
    welcomeTitle: "Soo dhawoow!",
    welcomeText:
      "Waxaan kaa caawin karaa qorshaynta safarkaaga iyo meelaha nasashada ee Soomaaliya. Dooro su'aal ama qor mid cusub.",
    suggestions: [
      "Fadlan iga qor safar 3 maalmood ah oo Jazeera ah",
      "Meesaha ugu quruxda badan Soomaaliya?",
      "Safar qoys oo Berbera ah, miyaa ila talin kartaa?",
      "Waa maxay waqtiga ugu fiican ee loo safro Laas Geel?",
    ],
    chatLabel: "Wada-hadalka",
    inputLabel: "Fariintaada",
    placeholder: "Qor su'aashaada halkan...",
    send: "Dir",
    copy: "Koobi",
    copied: "La koobiyeeyay",
    retry: "Mar kale isku day",
    typing: "Waa la qorayaa",
    assistant: "Kaaliyaha",
    itinerary: {
      day: "Maalin",
      place: "Goobta",
      activities: "Waxqabad",
      cost: "Qiyaas ($)",
      total: "Wadarta qiyaasta ah",
    },
    errors: {
      NETWORK: "Ma helin server-ka. Hubi in Django uu shaqeynayo (port 8000).",
      RATE_LIMIT: "Codsiyo badan ayaad dirtay. Fadlan sug hal daqiiqo.",
      MODEL_FAIL: "Moodelka ma jawaabin. Fadlan mar kale isku day.",
      BAD_INPUT: "Fariinta ma saxna ama way dheer tahay (max 4000).",
      SERVER: "Cilad server ayaa dhacday. Fadlan mar kale isku day.",
    },
  },

  en: {
    appName: "Somali Tour Guide",
    subtitle: "Your guide for travel and holidays in Somalia",
    newChat: "New chat",
    languageLabel: "Language",
    welcomeTitle: "Welcome!",
    welcomeText:
      "I can help you plan your trip and find great places to relax in Somalia. Pick a question or write your own.",
    suggestions: [
      "Please plan a 3-day trip to Jazeera Beach",
      "What are the most beautiful places in Somalia?",
      "Can you suggest a family trip to Berbera?",
      "What is the best time to visit Laas Geel?",
    ],
    chatLabel: "Conversation",
    inputLabel: "Your message",
    placeholder: "Write your question here...",
    send: "Send",
    copy: "Copy",
    copied: "Copied",
    retry: "Try again",
    typing: "Typing",
    assistant: "Assistant",
    itinerary: {
      day: "Day",
      place: "Place",
      activities: "Activities",
      cost: "Estimate ($)",
      total: "Estimated total",
    },
    errors: {
      NETWORK: "Cannot reach the server. Check that Django is running (port 8000).",
      RATE_LIMIT: "You sent too many requests. Please wait one minute.",
      MODEL_FAIL: "The model did not answer. Please try again.",
      BAD_INPUT: "The message is not valid or is too long (max 4000).",
      SERVER: "A server error happened. Please try again.",
    },
  },
};

export const SUPPORTED_LANGUAGES = [
  { code: "so", label: "Soomaali" },
  { code: "en", label: "English" },
];

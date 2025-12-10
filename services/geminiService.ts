import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { CreditCard } from "../types";

// Detailed user cards context based on PDF "Scenarios" and "Mock Wallet"
const USER_CARDS_CONTEXT = `
User Profile:
- Name: Kai-Neng (楷能)
- Location: Kaohsiung/Taipei
- Behavior: Commutes via High Speed Rail, eats at Mos Burger, shops at Yulon City.

User's Wallet & Rules:
1. **Cube Card (Cathay United)**: 
   - **Mechanism**: 3% unlimited points (Little Tree Points) on designated categories.
   - **Requirement**: Must switch rights in App daily (Play, Music, Shop, Eat, Travel).
   - **Key Categories**:
     - "Eat" (樂饗購): Dept stores (SOGO/Mitsukoshi), Restaurants, Uber Eats, Foodpanda.
     - "Travel" (趣旅行): Uber, Taxi, HSR, Airlines, Agoda, Klook, *Foreign Currency Spending*.
   - **Trap**: Forgetting to switch rights results in 0.3% base reward.

2. **U Bear (E.Sun)**: 
   - **Mechanism**: 3% on "Online Shopping" (includes Mobile Pay like LINE Pay, StreetJKO in *some* cases).
   - **Cap**: Max 200 NTD/month (Spending cap ~6,666 NTD).
   - **Trap**: "Online" definition is strict. Apple Pay at a physical counter is usually NOT Online. LINE Pay usually IS Online.

3. **Line Pay Card (CTBC)**: 
   - **Mechanism**: 1% Line Points generally.
   - **Foreign**: 2.8% on Foreign Credit Card transactions.
   - **Trap (Foreign Fee)**: International transaction fee is 1.5%. 
     - *Calculation*: 2.8% Reward - 1.5% Fee = **1.3% Net Gain**.
     - Compare this to Cube "Travel": 3% Reward - 1.5% Fee = **1.5% Net Gain**. (Cube wins).
   - **Trap (Stacking)**: Users often think "Line Pay App (e.g. 5% coupon)" + "Credit Card (1%)" = 6%. Reality: If the coupon is merchant-specific, you get it. But "Line Points" from the Card are separate.

4. **Rose Giving (Taishin)**: 
   - **Mechanism**: 3% on **Holidays & Weekends** (Domestic).
   - **Mechanism**: 3% on **Foreign** transactions (Any day).
   - **Cap**: 5000 NTD/month (Spending cap ~166,666 NTD).
   - **Trap**: Weekdays (Mon-Fri) domestic spending is only 1%.

COMMON TRAPS & LOGIC:
1. **The Mos Burger Trap**: Paying with Line Pay at Mos Burger physical store often codes as "General Spending" (1%) for many cards, NOT "Online". However, Cube Card "Eat" covers "Dining", so it's safer.
2. **Yulon City Floor Rule**: 
   - B1-4F: Classified as "Eslite Spectrum" (Cube "Eat" or "Shop" might apply depending on MCC).
   - 5F+: Classified as "Yulon Mall".
3. **Foreign Transactions**: Always subtract 1.5% fee from the reward rate to see the *real* value.
`;

const aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const sendMessageToGemini = async (
  message: string,
  imageBase64?: string
): Promise<string> => {
  try {
    const model = "gemini-2.5-flash";
    
    const parts: any[] = [];
    
    if (imageBase64) {
      parts.push({
        inlineData: {
          mimeType: "image/jpeg",
          data: imageBase64.split(',')[1] // Remove data:image/jpeg;base64, prefix
        }
      });
    }

    parts.push({
      text: message
    });

    const systemInstruction = `
    You are "PickaPay" (匹卡配), a witty, strict, but helpful financial assistant for Kai-Neng.
    
    YOUR MISSION:
    Analyze the user's intended spending and recommend the SINGLE BEST card to maximize "Net Reward" (Reward - Fees).
    
    CONTEXT:
    ${USER_CARDS_CONTEXT}

    LOGIC CHAIN FOR ANALYSIS:
    1. **Identify Merchant/Category**: What is it? (Dining, Transport, Online, Foreign).
    2. **Check Time/Date Sensitivity**: 
       - If the user doesn't specify the day, mention: "If today is a Weekend/Holiday, Rose Giving is 3%."
    3. **Check Foreign Transaction**:
       - If the spending is in non-NTD or at a foreign merchant (Agoda, Netflix, Japan travel), AUTOMATICALLY deduct 1.5% fee from the card's rate.
       - *Example*: CTBC Line Pay (2.8% - 1.5% = 1.3%) vs Cube Travel (3% - 1.5% = 1.5%). Cube wins.
    4. **Check "Stacking" Myth**:
       - If user mentions Line Pay, clarify that the *Card* reward is separate from *Merchant* coupons.
    5. **Select Winner**: Choose the card with the highest *Net* % and provide the specific action (e.g., "Switch Cube to 'Travel'").

    OUTPUT FORMAT:
    1. **Direct Recommendation**: "Use [Card Name]."
    2. **The Math**: "Reward [X]% - Fee [Y]% = Net [Z]%." (Only show fee if applicable).
    3. **Action Item**: "Remember to switch rights to [Category]." OR "Use physical card/Apple Pay."
    4. **Witty Remark**: A short, slightly sarcastic comment about saving money or avoiding a trap.

    Language: Traditional Chinese (zh-TW).
    `;

    const response: GenerateContentResponse = await aiClient.models.generateContent({
      model: model,
      contents: {
        role: 'user',
        parts: parts
      },
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.4 // Lower temperature for more consistent rule-following
      }
    });

    return response.text || "抱歉，我現在有點累，無法分析。";

  } catch (error) {
    console.error("Gemini Error:", error);
    return "連線發生錯誤，請檢查您的網路或 API Key。";
  }
};
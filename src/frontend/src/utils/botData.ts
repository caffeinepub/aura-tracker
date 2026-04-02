import { getLevel, getRank } from "./auraUtils";

export interface BotUser {
  id: string;
  name: string;
  aura: number;
  level: number;
  rankName: string;
  rankColor: string;
  streak: number;
}

type Personality = "grinder" | "consistent" | "lazy" | "volatile" | "declining";

interface RawBot {
  id: string;
  name: string;
  baseAura: number;
  streak: number;
  personality: Personality;
}

const personalityRanges: Record<Personality, [number, number]> = {
  grinder: [800, 2000],
  consistent: [200, 600],
  lazy: [20, 150],
  volatile: [-1200, 1500],
  declining: [-500, -50],
};

function seededRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function getDaySeed(id: string): number {
  const today = new Date();
  const dateStr = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;
  let hash = 0;
  const combined = id + dateStr;
  for (let i = 0; i < combined.length; i++) {
    hash = (hash << 5) - hash + combined.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export function getBotDailyGrowth(
  botId: string,
  personality: Personality,
): number {
  const [min, max] = personalityRanges[personality];
  const seed = getDaySeed(botId);
  const rand = seededRandom(seed);
  return Math.round(min + rand * (max - min));
}

const rawBots: {
  name: string;
  baseAura: number;
  streak: number;
  personality: Personality;
}[] = [
  // Broken Noob / Fallen / Cursed
  { name: "Aryan Ojha", baseAura: -999, streak: 0, personality: "declining" },
  { name: "Ravi Khatri", baseAura: -200, streak: 0, personality: "declining" },
  { name: "Deepak Yadav", baseAura: -850, streak: 1, personality: "volatile" },
  {
    name: "Suresh Pandey",
    baseAura: -1500,
    streak: 0,
    personality: "declining",
  },
  { name: "Mohan Tiwari", baseAura: -2200, streak: 2, personality: "lazy" },
  {
    name: "Bharat Mishra",
    baseAura: -3000,
    streak: 0,
    personality: "declining",
  },
  {
    name: "Lalit Chauhan",
    baseAura: -420,
    streak: 0,
    personality: "declining",
  },
  { name: "Dinesh Rawat", baseAura: -1100, streak: 1, personality: "volatile" },
  { name: "Pappu Lal", baseAura: -600, streak: 0, personality: "declining" },
  { name: "Chotu Yadav", baseAura: -1800, streak: 0, personality: "declining" },
  { name: "Ramesh Bajpai", baseAura: -300, streak: 1, personality: "volatile" },
  // Wanderer / Lost Soul / Noob
  { name: "Ankit Verma", baseAura: 120, streak: 3, personality: "lazy" },
  { name: "Pooja Singh", baseAura: 480, streak: 5, personality: "lazy" },
  { name: "Rahul Gupta", baseAura: 750, streak: 2, personality: "volatile" },
  { name: "Sunita Rao", baseAura: 900, streak: 4, personality: "lazy" },
  { name: "Mukesh Arora", baseAura: 200, streak: 1, personality: "lazy" },
  { name: "Golu Sharma", baseAura: 350, streak: 2, personality: "lazy" },
  { name: "Ritu Pal", baseAura: 580, streak: 3, personality: "lazy" },
  { name: "Sanjay Trivedi", baseAura: 820, streak: 4, personality: "volatile" },
  { name: "Vandana Singh", baseAura: 970, streak: 2, personality: "lazy" },
  // Pleb / Rookie / Apprentice
  { name: "Nisha Joshi", baseAura: 1100, streak: 7, personality: "lazy" },
  { name: "Vijay Kumar", baseAura: 1400, streak: 4, personality: "consistent" },
  { name: "Amit Saxena", baseAura: 1800, streak: 3, personality: "volatile" },
  {
    name: "Chetan Bhagat",
    baseAura: 2000,
    streak: 8,
    personality: "consistent",
  },
  { name: "Rekha Verma", baseAura: 1250, streak: 5, personality: "lazy" },
  { name: "Sumit Ahuja", baseAura: 2300, streak: 9, personality: "consistent" },
  { name: "Hemant Sahu", baseAura: 1050, streak: 3, personality: "lazy" },
  {
    name: "Pallavi Tomar",
    baseAura: 2100,
    streak: 6,
    personality: "consistent",
  },
  {
    name: "Vivaan Sethi",
    baseAura: 2800,
    streak: 7,
    personality: "consistent",
  },
  { name: "Kirti Misra", baseAura: 3200, streak: 5, personality: "lazy" },
  // Grinder / Hustler / Soldier
  { name: "Priya Patel", baseAura: 3700, streak: 9, personality: "consistent" },
  { name: "Rohan Mehta", baseAura: 4200, streak: 11, personality: "lazy" },
  { name: "Sneha Jain", baseAura: 5200, streak: 7, personality: "consistent" },
  {
    name: "Kunal Agarwal",
    baseAura: 5900,
    streak: 12,
    personality: "volatile",
  },
  { name: "Kavya Reddy", baseAura: 6400, streak: 6, personality: "lazy" },
  {
    name: "Anjali Sharma",
    baseAura: 7000,
    streak: 15,
    personality: "consistent",
  },
  { name: "Vishal Dubey", baseAura: 7600, streak: 10, personality: "lazy" },
  {
    name: "Manisha Nair",
    baseAura: 8200,
    streak: 18,
    personality: "consistent",
  },
  { name: "Saurabh Tripathi", baseAura: 8800, streak: 13, personality: "lazy" },
  {
    name: "Preeti Bhandari",
    baseAura: 9300,
    streak: 11,
    personality: "consistent",
  },
  {
    name: "Alok Srivastav",
    baseAura: 4600,
    streak: 8,
    personality: "volatile",
  },
  {
    name: "Disha Patani",
    baseAura: 6800,
    streak: 14,
    personality: "consistent",
  },
  // Warrior / Fighter / Sigma
  {
    name: "Aarav Shah",
    baseAura: 10400,
    streak: 22,
    personality: "consistent",
  },
  {
    name: "Tanvi Desai",
    baseAura: 11200,
    streak: 19,
    personality: "consistent",
  },
  {
    name: "Harsh Malhotra",
    baseAura: 12500,
    streak: 25,
    personality: "grinder",
  },
  {
    name: "Riya Kapoor",
    baseAura: 14200,
    streak: 21,
    personality: "consistent",
  },
  {
    name: "Nikhil Bhatt",
    baseAura: 15800,
    streak: 14,
    personality: "volatile",
  },
  { name: "Pallavi Iyer", baseAura: 17000, streak: 29, personality: "grinder" },
  {
    name: "Divya Pillai",
    baseAura: 19500,
    streak: 20,
    personality: "consistent",
  },
  { name: "Karan Bansal", baseAura: 21000, streak: 28, personality: "grinder" },
  {
    name: "Swati Kulkarni",
    baseAura: 22800,
    streak: 24,
    personality: "consistent",
  },
  {
    name: "Rahul Nair",
    baseAura: 13000,
    streak: 17,
    personality: "consistent",
  },
  { name: "Simran Bedi", baseAura: 16500, streak: 23, personality: "grinder" },
  // Alpha / Monk / Sage
  { name: "Arjun Nair", baseAura: 25000, streak: 35, personality: "grinder" },
  {
    name: "Meera Menon",
    baseAura: 27500,
    streak: 40,
    personality: "consistent",
  },
  { name: "Gaurav Soni", baseAura: 31000, streak: 30, personality: "grinder" },
  {
    name: "Siddharth Rao",
    baseAura: 34500,
    streak: 38,
    personality: "grinder",
  },
  {
    name: "Kritika Choudhary",
    baseAura: 38000,
    streak: 45,
    personality: "consistent",
  },
  { name: "Neha Bose", baseAura: 42000, streak: 27, personality: "consistent" },
  {
    name: "Shubham Chaudhary",
    baseAura: 45000,
    streak: 33,
    personality: "consistent",
  },
  {
    name: "Aditi Ghosh",
    baseAura: 48000,
    streak: 47,
    personality: "consistent",
  },
  {
    name: "Ishan Trivedi",
    baseAura: 36000,
    streak: 32,
    personality: "grinder",
  },
  {
    name: "Payal Krishnan",
    baseAura: 43000,
    streak: 36,
    personality: "consistent",
  },
  // Chad / Elite Chad / Specter
  { name: "Varun Bajaj", baseAura: 52000, streak: 42, personality: "grinder" },
  {
    name: "Ishaan Khanna",
    baseAura: 58000,
    streak: 50,
    personality: "grinder",
  },
  {
    name: "Pranav Shukla",
    baseAura: 66000,
    streak: 55,
    personality: "grinder",
  },
  {
    name: "Shruti Kapoor",
    baseAura: 73000,
    streak: 48,
    personality: "consistent",
  },
  { name: "Yash Agarwal", baseAura: 80000, streak: 60, personality: "grinder" },
  {
    name: "Priyanka Joshi",
    baseAura: 88000,
    streak: 58,
    personality: "grinder",
  },
  {
    name: "Naman Rastogi",
    baseAura: 95000,
    streak: 62,
    personality: "grinder",
  },
  {
    name: "Bhavna Tiwari",
    baseAura: 78000,
    streak: 52,
    personality: "consistent",
  },
  { name: "Sahil Anand", baseAura: 68000, streak: 49, personality: "grinder" },
  {
    name: "Trisha Malhotra",
    baseAura: 92000,
    streak: 57,
    personality: "consistent",
  },
  // Phantom / Giga Chad
  {
    name: "Vivek Srivastava",
    baseAura: 112000,
    streak: 70,
    personality: "grinder",
  },
  {
    name: "Shreya Mukherjee",
    baseAura: 125000,
    streak: 75,
    personality: "consistent",
  },
  {
    name: "Aditya Chatterjee",
    baseAura: 140000,
    streak: 80,
    personality: "grinder",
  },
  {
    name: "Poonam Dutta",
    baseAura: 155000,
    streak: 85,
    personality: "grinder",
  },
  {
    name: "Rohit Jha",
    baseAura: 168000,
    streak: 90,
    personality: "consistent",
  },
  { name: "Mihir Vora", baseAura: 118000, streak: 72, personality: "grinder" },
  {
    name: "Ankita Bahl",
    baseAura: 148000,
    streak: 78,
    personality: "consistent",
  },
  // Legend / Deity / Aura God
  {
    name: "Sakshi Pandey",
    baseAura: 182000,
    streak: 95,
    personality: "grinder",
  },
  {
    name: "Mohit Rastogi",
    baseAura: 205000,
    streak: 100,
    personality: "grinder",
  },
  {
    name: "Nitin Agrawal",
    baseAura: 238000,
    streak: 110,
    personality: "grinder",
  },
  {
    name: "Garima Thakur",
    baseAura: 270000,
    streak: 120,
    personality: "grinder",
  },
  {
    name: "Tarun Mishra",
    baseAura: 300000,
    streak: 130,
    personality: "grinder",
  },
  {
    name: "Ridhi Kapoor",
    baseAura: 220000,
    streak: 105,
    personality: "consistent",
  },
  {
    name: "Aakash Mehra",
    baseAura: 255000,
    streak: 115,
    personality: "grinder",
  },
  // Transcendent / Mythic / Celestial
  { name: "Renu Dixit", baseAura: 380000, streak: 140, personality: "grinder" },
  {
    name: "Sudhir Patil",
    baseAura: 470000,
    streak: 155,
    personality: "consistent",
  },
  {
    name: "Aarav Sharma",
    baseAura: 580000,
    streak: 170,
    personality: "grinder",
  },
  {
    name: "Vikram Batra",
    baseAura: 650000,
    streak: 165,
    personality: "grinder",
  },
  { name: "Zara Khan", baseAura: 490000, streak: 148, personality: "grinder" },
  // Ascended / Divine / Celestial top
  {
    name: "Priyanka Venkatesh",
    baseAura: 720000,
    streak: 185,
    personality: "grinder",
  },
  {
    name: "Arjun Kapoor",
    baseAura: 900000,
    streak: 210,
    personality: "grinder",
  },
  {
    name: "Devraj Singhania",
    baseAura: 1100000,
    streak: 230,
    personality: "grinder",
  },
  {
    name: "Ananya Krishnamurthy",
    baseAura: 1350000,
    streak: 250,
    personality: "grinder",
  },
];

const rawBotsWithIds: RawBot[] = rawBots.map((b, i) => ({
  ...b,
  id: `bot_${i}`,
}));

export function getBotTodayGrowth(botId: string): number {
  const bot = rawBotsWithIds.find((b) => b.id === botId);
  if (!bot) return 0;
  return getBotDailyGrowth(botId, bot.personality);
}

function getBotCurrentAura(bot: RawBot): number {
  return bot.baseAura + getBotDailyGrowth(bot.id, bot.personality);
}

export const BOT_USERS: BotUser[] = rawBotsWithIds.map((b) => {
  const currentAura = getBotCurrentAura(b);
  const rank = getRank(currentAura);
  return {
    id: b.id,
    name: b.name,
    aura: currentAura,
    level: getLevel(currentAura),
    rankName: rank.name,
    rankColor: rank.color,
    streak: b.streak,
  };
});

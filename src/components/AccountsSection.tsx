import { TrendingUp, TrendingDown, Wallet, PieChart, BarChart3 } from "lucide-react";
import type { Language } from "@/pages/Index";

const componentText = {
  bn: {
    transparency: "সম্পূর্ণ স্বচ্ছতা",
    sectionTitle: "হিসাব ও তহবিল",
    sectionDescription: "আমরা সম্পূর্ণ আর্থিক স্বচ্ছতায় বিশ্বাস করি। এখানে সকল কার্যক্রমের আয়, ব্যয় এবং তহবিল বরাদ্দের বিস্তারিত বিবরণ দেওয়া হলো।",
    totalFunds: "মোট তহবিল",
    currentBalance: "বর্তমান উপলব্ধ ব্যালেন্স",
    totalIncome: "মোট আয়",
    totalExpenses: "মোট ব্যয়",
    savingsAccount: "সঞ্চয় হিসাব",
    fundAllocation: "তহবিল বরাদ্দ",
    savings: "সঞ্চয়",
    operating: "পরিচালনা",
    eventWiseDetails: "অনুষ্ঠান অনুযায়ী বিবরণ",
    income: "আয়",
    expenses: "ব্যয়",
    balance: "উদ্বৃত্ত",
    transparencyNoteTitle: "সম্পূর্ণ স্বচ্ছতা",
    transparencyNote: "সমস্ত আর্থিক রেকর্ড বার্ষিক নিরীক্ষিত হয় এবং যেকোনো ক্লাব সদস্যের জন্য পর্যালোচনার জন্য উপলব্ধ। বিস্তারিত রসিদ বা প্রশ্নের জন্য আমাদের কোষাধ্যক্ষের সাথে যোগাযোগ করুন।",
    currency: "৳",
    locale: "bn-BD",
    eventAccounts: [
      // ... (same as original)
    ],
  },
  en: {
    transparency: "FULL TRANSPARENCY",
    sectionTitle: "Accounts & Funds",
    sectionDescription: "We believe in complete financial transparency. Here is a detailed breakdown of income, expenses, and fund allocation for all activities.",
    totalFunds: "Total Funds",
    currentBalance: "Current Available Balance",
    totalIncome: "Total Income",
    totalExpenses: "Total Expenses",
    savingsAccount: "Savings Account",
    fundAllocation: "Fund Allocation",
    savings: "Savings",
    operating: "Operating",
    eventWiseDetails: "Event-wise Details",
    income: "Income",
    expenses: "Expenses",
    balance: "Balance",
    transparencyNoteTitle: "Full Transparency",
    transparencyNote: "All financial records are audited annually and are available for review by any club member. Contact our treasurer for detailed receipts or queries.",
    currency: "BDT",
    locale: "en-US",
    eventAccounts: [
      // ... (translated)
    ],
  },
};

componentText.bn.eventAccounts = [
  {
    event: "বার্ষিক ক্রিকেট টুর্নামেন্ট ২০২৩",
    date: "অক্টোবর ২০২৩",
    income: 45000,
    expenses: 38000,
    balance: 7000,
    details: [
      { item: "নিবন্ধন ফি", amount: 30000, type: "income" },
      { item: "স্পন্সরশিপ", amount: 15000, type: "income" },
      { item: "ট্রফি ও মেডেল", amount: 12000, type: "expense" },
      { item: "মাঠ রক্ষণাবেক্ষণ", amount: 8000, type: "expense" },
      { item: "জলখাবার", amount: 10000, type: "expense" },
      { item: "সরঞ্জাম", amount: 8000, type: "expense" },
    ],
  },
  {
    event: "দীপাবলি সাংস্কৃতিক রাত",
    date: "নভেম্বর ২০২৩",
    income: 25000,
    expenses: 22000,
    balance: 3000,
    details: [
      { item: "টিকেট বিক্রয়", amount: 15000, type: "income" },
      { item: "অনুদান", amount: 10000, type: "income" },
      { item: "মঞ্চ ও সাজসজ্জা", amount: 8000, type: "expense" },
      { item: "সাউন্ড সিস্টেম", amount: 6000, type: "expense" },
      { item: "খাবার ও মিষ্টি", amount: 8000, type: "expense" },
    ],
  },
  {
    event: "স্বাধীনতা দিবস উদযাপন",
    date: "আগস্ট ২০২৩",
    income: 15000,
    expenses: 12000,
    balance: 3000,
    details: [
      { item: "অনুদান", amount: 15000, type: "income" },
      { item: "পতাকা ও সাজসজ্জা", amount: 5000, type: "expense" },
      { item: "পুরস্কার", amount: 4000, type: "expense" },
      { item: "জলখাবার", amount: 3000, type: "expense" },
    ],
  },
  {
    event: "গ্রাম পরিচ্ছন্নতা অভিযান",
    date: "২০২৩",
    income: 5000,
    expenses: 4500,
    balance: 500,
    details: [
      { item: "স্থানীয় অনুদান", amount: 5000, type: "income" },
      { item: "পরিষ্কার সামগ্রী", amount: 3000, type: "expense" },
      { item: "জলখাবার", amount: 1500, type: "expense" },
    ],
  },
];

componentText.en.eventAccounts = [
  {
    event: "Annual Cricket Tournament 2023",
    date: "October 2023",
    income: 45000,
    expenses: 38000,
    balance: 7000,
    details: [
      { item: "Registration Fees", amount: 30000, type: "income" },
      { item: "Sponsorship", amount: 15000, type: "income" },
      { item: "Trophies & Medals", amount: 12000, type: "expense" },
      { item: "Ground Maintenance", amount: 8000, type: "expense" },
      { item: "Snacks", amount: 10000, type: "expense" },
      { item: "Equipment", amount: 8000, type: "expense" },
    ],
  },
  {
    event: "Diwali Cultural Night",
    date: "November 2023",
    income: 25000,
    expenses: 22000,
    balance: 3000,
    details: [
      { item: "Ticket Sales", amount: 15000, type: "income" },
      { item: "Donations", amount: 10000, type: "income" },
      { item: "Stage & Decoration", amount: 8000, type: "expense" },
      { item: "Sound System", amount: 6000, type: "expense" },
      { item: "Food & Sweets", amount: 8000, type: "expense" },
    ],
  },
  {
    event: "Independence Day Celebration",
    date: "August 2023",
    income: 15000,
    expenses: 12000,
    balance: 3000,
    details: [
      { item: "Donations", amount: 15000, type: "income" },
      { item: "Flags & Decorations", amount: 5000, type: "expense" },
      { item: "Prizes", amount: 4000, type: "expense" },
      { item: "Snacks", amount: 3000, type: "expense" },
    ],
  },
  {
    event: "Village Clean-Up Drive",
    date: "2023",
    income: 5000,
    expenses: 4500,
    balance: 500,
    details: [
      { item: "Local Donations", amount: 5000, type: "income" },
      { item: "Cleaning Supplies", amount: 3000, type: "expense" },
      { item: "Refreshments", amount: 1500, type: "expense" },
    ],
  },
];

const totalFunds = {
  totalIncome: 90000,
  totalExpenses: 76500,
  currentBalance: 28500,
  savingsAccount: 15000,
  operatingFund: 13500,
};

interface AccountsSectionProps {
  language: Language;
}

export function AccountsSection({ language }: AccountsSectionProps) {
  const text = componentText[language];

  return (
    <section id="accounts" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-secondary text-secondary-foreground font-semibold text-sm shadow-sharp-sm mb-4">
            {text.transparency}
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6 font-bold">
            {text.sectionTitle}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {text.sectionDescription}
          </p>
        </div>

        {/* Total Fund Overview */}
        <div className="grid lg:grid-cols-5 gap-6 mb-16">
          <div className="lg:col-span-2 border-4 border-foreground shadow-sharp gradient-primary p-8 text-primary-foreground">
            <div className="flex items-center gap-3 mb-6">
              <Wallet className="w-10 h-10" />
              <span className="font-display text-xl font-bold">{text.totalFunds}</span>
            </div>
            <p className="font-display text-5xl md:text-6xl mb-2 font-bold">
              {text.currency}{totalFunds.currentBalance.toLocaleString(text.locale)}
            </p>
            <p className="text-primary-foreground/80">{text.currentBalance}</p>
          </div>

          <div className="border-2 border-foreground shadow-sharp bg-background p-6">
            <TrendingUp className="w-8 h-8 text-primary mb-3" />
            <p className="text-sm text-muted-foreground mb-1">{text.totalIncome}</p>
            <p className="font-display text-2xl text-primary font-bold">{text.currency}{totalFunds.totalIncome.toLocaleString(text.locale)}</p>
          </div>

          <div className="border-2 border-foreground shadow-sharp bg-background p-6">
            <TrendingDown className="w-8 h-8 text-destructive mb-3" />
            <p className="text-sm text-muted-foreground mb-1">{text.totalExpenses}</p>
            <p className="font-display text-2xl text-destructive font-bold">{text.currency}{totalFunds.totalExpenses.toLocaleString(text.locale)}</p>
          </div>

          <div className="border-2 border-foreground shadow-sharp bg-background p-6">
            <PieChart className="w-8 h-8 text-secondary mb-3" />
            <p className="text-sm text-muted-foreground mb-1">{text.savingsAccount}</p>
            <p className="font-display text-2xl font-bold">{text.currency}{totalFunds.savingsAccount.toLocaleString(text.locale)}</p>
          </div>
        </div>

        {/* Fund Allocation Bar */}
        <div className="border-2 border-foreground shadow-sharp bg-muted p-6 mb-16">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-xl font-bold">{text.fundAllocation}</h3>
            <BarChart3 className="w-6 h-6 text-primary" />
          </div>
          <div className="flex h-8 overflow-hidden border-2 border-foreground">
            <div 
              className="gradient-primary flex items-center justify-center text-xs font-bold text-primary-foreground"
              style={{ width: `${(totalFunds.savingsAccount / totalFunds.currentBalance) * 100}%` }}
            >
              {text.savings}
            </div>
            <div 
              className="gradient-gold flex items-center justify-center text-xs font-bold"
              style={{ width: `${(totalFunds.operatingFund / totalFunds.currentBalance) * 100}%` }}
            >
              {text.operating}
            </div>
          </div>
          <div className="flex justify-between mt-2 text-sm text-muted-foreground">
            <span>{text.savings}: {text.currency}{totalFunds.savingsAccount.toLocaleString(text.locale)} ({Math.round((totalFunds.savingsAccount / totalFunds.currentBalance) * 100)}%)</span>
            <span>{text.operating}: {text.currency}{totalFunds.operatingFund.toLocaleString(text.locale)} ({Math.round((totalFunds.operatingFund / totalFunds.currentBalance) * 100)}%)</span>
          </div>
        </div>

        {/* Event-wise Accounts */}
        <h3 className="font-display text-2xl mb-8 font-bold">{text.eventWiseDetails}</h3>
        <div className="grid lg:grid-cols-2 gap-8">
          {text.eventAccounts.map((event, index) => (
            <div
              key={event.event}
              className="border-2 border-foreground shadow-sharp bg-background animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Event Header */}
              <div className="border-b-2 border-foreground p-6">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-display text-lg font-bold">{event.event}</h4>
                  <span className="text-sm text-muted-foreground">{event.date}</span>
                </div>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-xs text-muted-foreground">{text.income}</p>
                    <p className="font-display text-lg text-primary font-bold">{text.currency}{event.income.toLocaleString(text.locale)}</p>
                  </div>
                  <div className="border-x border-border">
                    <p className="text-xs text-muted-foreground">{text.expenses}</p>
                    <p className="font-display text-lg text-destructive font-bold">{text.currency}{event.expenses.toLocaleString(text.locale)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{text.balance}</p>
                    <p className={`font-display text-lg font-bold ${event.balance >= 0 ? "text-primary" : "text-destructive"}`}>
                      {text.currency}{event.balance.toLocaleString(text.locale)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Details */}
              <div className="p-6">
                <table className="w-full text-sm">
                  <tbody>
                    {event.details.map((detail, i) => (
                      <tr key={i} className="border-b border-border last:border-0">
                        <td className="py-2">{detail.item}</td>
                        <td className={`py-2 text-right font-medium ${
                          detail.type === "income" ? "text-primary" : "text-destructive"
                        }`}>
                          {detail.type === "income" ? "+" : "-"}{text.currency}{detail.amount.toLocaleString(text.locale)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>

        {/* Transparency Note */}
        <div className="mt-12 border-4 border-primary shadow-sharp-primary p-6 text-center">
          <p className="font-display text-xl mb-2 font-bold">{text.transparencyNoteTitle}</p>
          <p className="text-muted-foreground">
            {text.transparencyNote}
          </p>
        </div>
      </div>
    </section>
  );
}

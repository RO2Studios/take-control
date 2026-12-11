/* Local curriculum. IDs are permanent keys in moneyAhead.v2.learned. */
(function(root) {
'use strict';
const lessons = [
  {
    "id": "zero",
    "title": "Every dollar has a job",
    "min": 2,
    "body": [
      "A zero-based budget means your take-home pay minus everything you assign equals zero. Not zero in the bank. Zero dollars without a purpose.",
      "Money with no job gets spent on whatever shows up first. Money with a job, even if the job is \"savings\" or \"fun,\" stays where you put it. That one shift is why people who budget this way stop wondering where it all went.",
      "The app enforces this on the Review step of your plan: the pill reads \"Every dollar has a job\" only when the leftover is zero."
    ],
    "action": {
      "label": "Check my plan",
      "view": "plan"
    },
    "q": {
      "question": "You finish your plan and $140 a month is left unassigned. What does zero-based budgeting say to do?",
      "options": [
        "Leave it as a cushion in checking",
        "Give it a job: savings, debt, or a limit",
        "Spend it on fun since the budget is covered"
      ],
      "answer": 1,
      "why": "Unassigned money disappears. Giving it a named job, even a fun one, keeps it under your control."
    }
  },
  {
    "id": "pay",
    "title": "Pay yourself first",
    "min": 2,
    "body": [
      "Give savings a place in your payday plan. Start with an amount you can set aside after accounting for essential bills and minimum payments.",
      "If payday brings $900 and you need $860 before the next deposit, a $50 transfer would leave a gap. Try a smaller transfer or wait until your income clears.",
      "Check your forecast before automating a deposit. Revisit the amount when income or bills change."
    ],
    "action": {
      "label": "Review upcoming payments",
      "view": "today",
      "sub": "outlook"
    },
    "q": {
      "question": "When should the transfer to savings happen?",
      "options": [
        "After pay clears and you have accounted for upcoming bills",
        "At the end of the month with what is left",
        "Whenever the balance looks high"
      ],
      "answer": 0,
      "why": "Planning a transfer around confirmed income helps protect money needed for bills."
    },
    "source": [
      "CFPB · Emergency funds",
      "https://www.consumerfinance.gov/an-essential-guide-to-building-an-emergency-fund/"
    ]
  },
  {
    "id": "ef",
    "title": "Why $1,000 first",
    "min": 2,
    "body": [
      "Take Control uses $1,000 as a starter goal. Choose a target that fits the costs you might face and what you can set aside. Even a smaller reserve can help with a flat tire or copay.",
      "Once you reach your first goal, compare your reserve with a month of essential expenses. Consider how long it might take to replace a lost paycheck.",
      "Open Goals to see your balance, target and projected progress."
    ],
    "action": {
      "label": "See my fund",
      "view": "today",
      "sub": "goals"
    },
    "q": {
      "question": "What is the main purpose of the first $1,000?",
      "options": [
        "Earning interest",
        "Keeping a surprise bill from becoming debt",
        "Covering a month of rent"
      ],
      "answer": 1,
      "why": "It is a firewall against debt. Interest and bigger targets come later."
    },
    "source": [
      "CFPB · Emergency funds",
      "https://www.consumerfinance.gov/an-essential-guide-to-building-an-emergency-fund/"
    ]
  },
  {
    "id": "needs",
    "title": "Needs, wants, and the 50/30/20 guide",
    "min": 3,
    "body": [
      "A common guide: about 50% of take-home to needs, 30% to wants, 20% to savings and debt payoff. It is a guide, not a rule. High rent or childcare can push needs past 50%.",
      "The useful part is the honesty. A car payment is a need. A new car is a want. Groceries are a need. DoorDash is a want. Naming each line correctly is half the budget.",
      "The app marks every category as a need or a want and compares your plan to the guide on the Review step."
    ],
    "action": {
      "label": "Compare my plan",
      "view": "plan"
    },
    "q": {
      "question": "Which is a want?",
      "options": [
        "Car insurance",
        "Groceries",
        "Food delivery"
      ],
      "answer": 2,
      "why": "Food is a need. Having it delivered is a want. Both can be in the budget, but they belong in different lines."
    }
  },
  {
    "id": "subs",
    "title": "The subscription leak",
    "min": 2,
    "body": [
      "A $12 membership and a $25 streaming plan can seem small separately. Together they cost $444 a year if both renew monthly.",
      "Check your statements for recurring charges. Confirm the price, next renewal and cancellation terms. Decide which ones you still use.",
      "If you cancel, keep the confirmation and check the next statement. Decide what you want to do with the money you free up."
    ],
    "action": {
      "label": "Open the reconcile",
      "view": "today",
      "sub": "bank"
    },
    "q": {
      "question": "A $24.99 gym charge you forgot about shows up in the reconcile. Best move?",
      "options": [
        "Ignore it, it is small",
        "Decide: budget it as a bill or add it to the cancel list",
        "Delete it from the list"
      ],
      "answer": 1,
      "why": "Small and recurring is how money leaks. Decide on purpose, either way."
    }
  },
  {
    "id": "time",
    "title": "Time is the multiplier",
    "min": 2,
    "body": [
      "At a steady hypothetical 7% annual return, money roughly doubles in ten years. Divide 72 by the annual percentage rate for a rough doubling time. Actual investment returns vary and you can lose money.",
      "Starting earlier gives each deposit more time to grow. The final amount also depends on your contributions, fees and returns.",
      "The \"Where saving takes you\" card and the \"Future you\" line on purchases are this lesson in numbers."
    ],
    "action": {
      "label": "Try the savings slider",
      "view": "today",
      "sub": "goals"
    },
    "q": {
      "question": "At 7% a year, money roughly doubles every...",
      "options": [
        "3 years",
        "10 years",
        "25 years"
      ],
      "answer": 1,
      "why": "About every ten years. Thirty years is three doublings, so $1 becomes about $8."
    },
    "source": [
      "Investor.gov · Compound interest",
      "https://www.investor.gov/additional-resources/information/youth/teachers-classroom-resources/what-compound-interest"
    ]
  },
  {
    "id": "paycheck",
    "title": "Budget by paycheck, not by month",
    "min": 2,
    "body": [
      "Bills come due by date, but money arrives by paycheck. Budgeting by month hides the gap where rent is due on the 1st and the paycheck lands on the 3rd.",
      "The fix is to ask one question on every payday: which bills come due before the next check? Cover those first, then savings, then what is left is yours until the next one.",
      "The app's paycheck split answers that question automatically within three days of payday."
    ],
    "action": {
      "label": "See the split",
      "view": "today",
      "sub": "spend"
    },
    "q": {
      "question": "On payday, what should you check first?",
      "options": [
        "What is left after fun",
        "Which bills are due before the next paycheck",
        "Your credit score"
      ],
      "answer": 1,
      "why": "Bills due before the next check are the ones this check must cover."
    },
    "source": [
      "CFPB · Your Money, Your Goals",
      "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_financial-empowerment_toolkit.pdf#page=99"
    ]
  },
  {
    "id": "debt",
    "title": "Debt: snowball or avalanche",
    "min": 3,
    "body": [
      "Two proven ways to pay off several debts. Snowball: smallest balance first, for quick wins that keep you going. Avalanche: highest interest rate first, which costs less in total.",
      "Keep up required payments on all accounts if you can. After covering essentials, compare where an extra payment would help. Check terms for promotional rates and prepayment fees.",
      "Review the payment amounts in Plan. A larger scheduled payment should fit alongside your other bills."
    ],
    "action": {
      "label": "Add extra on debt",
      "view": "plan"
    },
    "q": {
      "question": "With fixed rates, the same payment budget and no penalties, which strategy usually saves the most interest?",
      "options": [
        "Snowball",
        "Avalanche",
        "They are equal"
      ],
      "answer": 1,
      "why": "Avalanche targets the highest rate. Snowball often wins on motivation. Pick the one you will keep doing."
    }
  },
  {
    "id": "give",
    "title": "Giving on purpose",
    "min": 2,
    "body": [
      "For many people, giving a tithe or to charity is the first line of the budget, not the last. Whatever your conviction, the same rule applies as savings: decide the amount in advance and move it when the paycheck lands.",
      "If giving is a priority, choose an amount that works alongside essentials. Revisit it when your circumstances change.",
      "The app has a Giving step right after income, set as a percent of each paycheck, and tracks the year as you go."
    ],
    "action": {
      "label": "Set my giving",
      "view": "plan"
    },
    "q": {
      "question": "The most reliable way to give a set percent each paycheck is to...",
      "options": [
        "Give what is left at month end",
        "Plan it off the top on payday",
        "Give once a year"
      ],
      "answer": 1,
      "why": "Off the top, on payday, like savings. Planned giving is consistent giving."
    }
  },
  {
    "id": "balance",
    "title": "Your balance is not your spendable money",
    "min": 2,
    "body": [
      "The number in your banking app includes money already promised: rent on the 1st, the car payment on the 12th, the tithe on Friday. Spending from that number is how the overdraft happens.",
      "Start with available funds. Subtract upcoming bills, planned savings and any cushion you want to protect. Avoid counting charges twice if the bank has already deducted them.",
      "Today’s allowance divides your remaining everyday budget across the remaining days. Check the forecast separately. A bill can leave you short even when you are under that allowance."
    ],
    "action": {
      "label": "See my forecast",
      "view": "today",
      "sub": "outlook"
    },
    "q": {
      "question": "Your bank shows $900. Rent of $800 is due in three days, payday is in five. How much is spendable?",
      "options": [
        "$900",
        "$100 minus anything else due first",
        "$0 until payday"
      ],
      "answer": 1,
      "why": "Promised money is not spendable money. Subtract what is due before the next check."
    }
  },
  {
    "id": "grow",
    "title": "Invest 3% in yourself",
    "min": 2,
    "body": [
      "A course, a license or a book can build a skill you can use at work. This app uses 3% as an optional planning example. Pick an amount that fits after essentials and check whether your employer will pay.",
      "Before buying a course, ask whether employers value the skill. Compare the total cost with a free option. A raise is never guaranteed.",
      "For example, 3% of $45,000 is $1,350 per year, or $112.50 per month. You can start with a free library course while you save."
    ],
    "action": {
      "label": "See where I am on the ladder",
      "view": "today",
      "sub": "goals"
    },
    "q": {
      "question": "Which spending is most likely to raise what you earn next year?",
      "options": [
        "A newer phone",
        "A certification or course in your field",
        "Upgrading streaming plans"
      ],
      "answer": 1,
      "why": "Skills compound like money does. Three percent of income, every year, aimed at your own earning power."
    }
  },
  {
    "id": "assets",
    "title": "Assets and liabilities",
    "min": 3,
    "body": [
      "An asset is something you own that has value. A liability is something you owe. One purchase can give you both.",
      "Suppose your car is worth $16,000 and you owe $11,000 on the loan. The car is an asset, the loan is a liability and the difference is $5,000 of equity. If the car drops to $10,000 while the loan stays at $11,000, equity becomes negative.",
      "When you calculate net worth, list the current value of what you own and subtract the balances you owe. For your monthly budget, record the payments instead."
    ],
    "action": {
      "label": "See my savings ladder",
      "view": "today",
      "sub": "goals"
    },
    "q": {
      "question": "Your car is worth $16,000 and the loan balance is $11,000. How much equity do you have?",
      "options": [
        "$16,000",
        "$5,000",
        "$11,000"
      ],
      "answer": 1,
      "why": "Subtract the loan balance from the car’s current value."
    },
    "source": [
      "Colorado State University · Net worth statements",
      "https://extension.colostate.edu/resource/net-worth-statements/"
    ]
  },
  {
    "id": "credit101",
    "title": "How credit cards and borrowing work",
    "min": 3,
    "body": [
      "A credit card is a revolving loan. Your issuer gives you a credit limit; purchases increase what you owe, and payments reduce it. The available credit is not extra income.",
      "Your statement balance is what you owed when the billing cycle closed. Paying the full statement balance by the due date generally avoids purchase interest if your card has a grace period and you qualify for it. Paying only the minimum can lead to interest on what remains.",
      "APR means annual percentage rate. Interest on most cards is calculated using daily balances, so an APR of 24% is not a flat $24 fee per $100 borrowed. Fees, cash advances, and promotional rates can change the cost. Read your card agreement."
    ],
    "action": {
      "label": "Review my credit cards",
      "view": "plan"
    },
    "q": {
      "question": "Which habit usually helps avoid interest on ordinary purchases when a grace period applies?",
      "options": [
        "Pay only the minimum payment",
        "Pay the statement balance in full by the due date",
        "Use more of your available limit"
      ],
      "answer": 1,
      "why": "Paying the full statement balance by the due date typically preserves the purchase grace period when the card's terms allow it."
    }
  },
  {
    "id": "creditcost",
    "title": "Why minimum payments keep debt around",
    "min": 3,
    "body": [
      "A minimum payment keeps an account from becoming late when paid on time, but it is not a repayment plan. Part of the payment can go to interest instead of reducing principal.",
      "For illustration, a $3,000 balance at 24% APR costs about $60 of interest in the first month by a simple APR ÷ 12 estimate. Real interest is usually computed daily and can vary.",
      "If you cannot pay in full, avoid adding charges where possible. Pay at least the minimum on every card and consider directing additional money to the highest-APR balance first. Compare payoff timelines using your actual card terms."
    ],
    "action": {
      "label": "See estimated credit card interest",
      "view": "review"
    },
    "q": {
      "question": "What usually happens if you pay only the minimum on an interest-bearing card?",
      "options": [
        "The remaining balance is automatically interest-free",
        "Debt may take longer to repay and cost more interest",
        "Your APR automatically drops to zero"
      ],
      "answer": 1,
      "why": "Minimum payments can be small relative to the balance, allowing interest to accumulate and extending repayment."
    }
  },
  {
    "id": "creditscore",
    "title": "Building healthy credit",
    "min": 3,
    "body": [
      "Credit reports record borrowing history. Credit scores are estimates of credit risk based on information in those reports. Different lenders and scoring models may use different scores.",
      "Payment history is important: pay every bill on time. Credit utilization is the share of revolving limits currently in use. Lower reported utilization can help; a common rule of thumb is to stay below 30%, though there is no universal scoring cutoff and lower may be better.",
      "Check your credit reports for errors, keep borrowing affordable, and avoid applying for credit you do not need. Carrying a balance and paying interest is not required to build good credit."
    ],
    "action": {
      "label": "Review my debt plan",
      "view": "plan"
    },
    "q": {
      "question": "Do you need to carry an interest-bearing balance to build a strong credit history?",
      "options": [
        "Yes, every month",
        "No, on-time payments and responsible credit use can build credit",
        "Only if your limit is high"
      ],
      "answer": 1,
      "why": "You do not have to pay credit card interest to establish positive credit history."
    }
  },
  {
    "id": "report",
    "title": "Read your credit report",
    "min": 2,
    "body": [
      "Your credit report lists accounts, balances and payment history. A score summarizes parts of that record. Start with the record when something looks wrong.",
      "In the U.S., use AnnualCreditReport.com to request free reports. Compare account names, payment dates and balances with your own statements. Reports can differ by bureau.",
      "If an account looks unfamiliar, check the lender name. For an error, keep copies and dispute it with the bureau and the company that supplied the information. Keep personal identifiers out of budget notes."
    ],
    "action": {
      "label": "Review my accounts",
      "view": "plan"
    },
    "q": {
      "question": "A paid account shows a late payment you can document was on time. What helps?",
      "options": [
        "Close all accounts",
        "Pay a credit repair service first",
        "Gather statements and dispute the error"
      ],
      "answer": 2,
      "why": "Dated records support a specific correction."
    },
    "source": [
      "CFPB · Free credit reports",
      "https://www.consumerfinance.gov/ask-cfpb/how-do-i-get-a-free-copy-of-my-credit-reports-en-5/"
    ]
  },
  {
    "id": "fraud",
    "title": "Spot a fake fraud alert",
    "min": 2,
    "body": [
      "A caller says your money is at risk and asks for the code your credit union just sent. Caller ID can be faked. Urgency is your cue to pause.",
      "End the call. Open your usual banking app or call the number printed on your card. Never move money to a “safe account” at a caller’s request or read them a verification code.",
      "If you already sent money or shared a code, contact your financial institution immediately through a verified number. Ask how to secure the account and report the incident."
    ],
    "action": {
      "label": "Review recent transactions",
      "view": "today",
      "sub": "outlook"
    },
    "q": {
      "question": "An unexpected caller asks you to confirm a transfer by reading a code. What do you do?",
      "options": [
        "Hang up and call the number on your card",
        "Read the code",
        "Call the number in the text"
      ],
      "answer": 0,
      "why": "Use a contact method you chose independently."
    },
    "source": [
      "FTC · Fraud alert calls",
      "https://consumer.ftc.gov/consumer-alerts/2024/06/got-call-about-fraud-activity-your-bank-account-it-could-be-scammer"
    ]
  },
  {
    "id": "overdraft",
    "title": "Catch an overdraft early",
    "min": 2,
    "body": [
      "A deposit may still be on hold when an automatic payment arrives. Check available funds, pending charges and the date each bill is due.",
      "Imagine $140 available, a $95 utility draft tomorrow and a $60 grocery trip today. That leaves a $15 gap before the next deposit. Check for flexible spending or contact the biller before the due date.",
      "Ask your institution about low-balance alerts and overdraft terms. In the U.S., declining standard ATM and one-time debit overdraft coverage still leaves checks and recurring payments to consider."
    ],
    "action": {
      "label": "Check my forecast",
      "view": "today",
      "sub": "outlook"
    },
    "q": {
      "question": "Which number helps you spot a gap between paydays?",
      "options": [
        "Your monthly income",
        "The lowest projected balance before payday",
        "Your credit limit"
      ],
      "answer": 1,
      "why": "A low point can occur before a deposit arrives."
    },
    "source": [
      "CFPB · Overdraft fees",
      "https://www.consumerfinance.gov/ask-cfpb/what-can-i-do-if-my-bank-charged-me-a-fee-for-overdrawing-my-account-en-1037/"
    ]
  },
  {
    "id": "irregular",
    "title": "Plan around uneven pay",
    "min": 2,
    "body": [
      "If hours or commissions vary, put confirmed income and due dates on a calendar. Separate money already available from money you hope will arrive.",
      "Suppose you have $850 and expect a $400 invoice payment. If $800 of bills come due before the client pays, your starting room is $50 before other commitments.",
      "Build a lower-income version of the plan first. When extra money clears, revisit essentials, upcoming costs and your reserve. Update estimates if a job or deposit moves."
    ],
    "action": {
      "label": "See upcoming bills",
      "view": "today",
      "sub": "outlook"
    },
    "q": {
      "question": "Your client usually pays Friday but has not confirmed. What should cover Thursday’s bills?",
      "options": [
        "Available funds",
        "The unpaid invoice",
        "Next month’s estimate"
      ],
      "answer": 0,
      "why": "A later deposit cannot cover an earlier draft."
    },
    "source": [
      "CFPB · Your Money, Your Goals",
      "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_financial-empowerment_toolkit.pdf#page=99"
    ]
  },
  {
    "id": "unexpected",
    "title": "Prepare for surprise expenses",
    "min": 2,
    "body": [
      "An annual registration fee and a broken water heater both cost money. You know when registration is due, so give it a separate place in your plan.",
      "For a $240 renewal in six months, set aside $40 each month if your budget allows. Divide the remaining cost by the deposits you have left.",
      "Keep a separate reserve for urgent surprises. After using it, choose a realistic first deposit to start rebuilding."
    ],
    "action": {
      "label": "Plan an upcoming expense",
      "view": "plan"
    },
    "q": {
      "question": "You have $60 saved for a $240 renewal in six months. How much more per month?",
      "options": [
        "$40",
        "$30",
        "$60"
      ],
      "answer": 1,
      "why": "The remaining $180 divided by six is $30."
    },
    "source": [
      "CFPB · Emergency funds",
      "https://www.consumerfinance.gov/an-essential-guide-to-building-an-emergency-fund/"
    ]
  },
  {
    "id": "auto",
    "title": "Compare vehicle financing",
    "min": 2,
    "body": [
      "Compare the out-the-door price, amount financed, APR, term, fees and total of payments. Use the same down payment when comparing offers.",
      "With identical upfront costs, $400 for 60 months totals $24,000. Paying $350 for 72 months totals $25,200. The lower payment costs $1,200 more over the full term.",
      "Add insurance, fuel, maintenance and registration to your monthly estimate. Check whether that combined cost fits when other bills come due."
    ],
    "action": {
      "label": "Check my transportation budget",
      "view": "plan"
    },
    "q": {
      "question": "Which offer has the lower total of payments?",
      "options": [
        "$350 for 72 months",
        "They cost the same",
        "$400 for 60 months"
      ],
      "answer": 2,
      "why": "Multiply each payment by the number of months and compare upfront costs separately."
    },
    "source": [
      "CFPB · Compare auto loans",
      "https://www.consumerfinance.gov/ask-cfpb/how-do-i-compare-auto-loan-offers-what-should-i-look-at-besides-the-monthly-payment-en-753/"
    ]
  },
  {
    "id": "compound",
    "title": "How compound interest works",
    "min": 2,
    "body": [
      "With compound interest, interest that stays in the account can earn interest too. How often it compounds and how long the money stays invested both matter.",
      "At a fixed 5% compounded annually, $1,000 becomes $1,050 after one year. In year two, 5% applies to $1,050, producing $52.50 of interest.",
      "This example assumes no fees, taxes, withdrawals or rate changes. Compare it with a savings projection and change one input at a time."
    ],
    "action": {
      "label": "Try the savings slider",
      "view": "today",
      "sub": "goals"
    },
    "q": {
      "question": "In the example, how much is in the account after two years?",
      "options": [
        "$1,100",
        "$1,102.50",
        "$1,050"
      ],
      "answer": 1,
      "why": "The extra $2.50 comes from interest earned on the first year’s $50."
    },
    "source": [
      "Investor.gov · Compound interest",
      "https://www.investor.gov/additional-resources/information/youth/teachers-classroom-resources/what-compound-interest"
    ]
  },
  {
    "id": "couples",
    "title": "Have a money check-in together",
    "min": 2,
    "body": [
      "Start with a shared goal and one question. “What changed since last week?” is easier to answer than “Why did you spend that?”",
      "Take turns naming a win and a concern. If a repair cost $90 more than planned, decide together which flexible expense can wait or whether to use a reserve.",
      "Agree on one action, who will handle it and when to check back. Review any summary together before sharing it. Keep passwords private."
    ],
    "action": {
      "label": "Start a weekly review",
      "view": "review"
    },
    "q": {
      "question": "What makes a weekly agreement easy to follow up on?",
      "options": [
        "A named action, owner and date",
        "A promise to do better",
        "One person guessing the other’s priorities"
      ],
      "answer": 0,
      "why": "A specific commitment gives you something concrete to revisit."
    },
    "source": [
      "CFPB · Your Money, Your Goals",
      "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_financial-empowerment_toolkit.pdf#page=99"
    ]
  },
  {
    "id": "setback",
    "title": "Recover after a setback",
    "min": 2,
    "body": [
      "An unexpected bill can change an entire month. Start by updating the balance and listing what is due before your next reliable income.",
      "Consider the consequences of missing each payment. Protect essentials such as housing, food, medication and transportation to work. If a payment looks difficult, call the provider early to ask about options.",
      "Revise the plan with any agreed changes. Pick one small recovery action for this week, even if that is simply confirming every expense."
    ],
    "action": {
      "label": "Review my forecast",
      "view": "today",
      "sub": "outlook"
    },
    "q": {
      "question": "An emergency repair used most of your cash. What comes first?",
      "options": [
        "Ignore the forecast",
        "Try to rebuild the full reserve tonight",
        "Update the balance and review essential bills"
      ],
      "answer": 2,
      "why": "An accurate starting point helps you decide what can wait."
    },
    "source": [
      "CFPB · Prioritizing bills",
      "https://files-prod.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_prioritizing-bills_tool.pdf"
    ]
  },
  {
    "id": "retire",
    "title": "Start planning for retirement",
    "min": 2,
    "body": [
      "If your employer offers a retirement plan, check eligibility, contribution options, fees and whether the employer matches contributions.",
      "For example, an employer might match half of your contribution up to 4% of eligible pay. On $2,000 of eligible pay, contributing $80 would add a $40 match under those terms.",
      "Read the plan’s vesting schedule to see when employer contributions become yours. Investment values can fall. Compare risk, diversification and time until retirement before selecting investments."
    ],
    "action": {
      "label": "Review my savings plan",
      "view": "plan"
    },
    "q": {
      "question": "What determines how much of an employer match you keep if you leave?",
      "options": [
        "Your checking balance",
        "The plan’s vesting rules",
        "Your credit score"
      ],
      "answer": 1,
      "why": "Vesting describes ownership of employer contributions. Check the terms of your plan."
    },
    "source": [
      "Department of Labor · Retirement plans",
      "https://www.dol.gov/agencies/ebsa/about-ebsa/our-activities/resource-center/publications/what-you-should-know-about-your-retirement-plan/"
    ]
  }
];

const paths = [
  {title:'Budgeting Fundamentals',badge:'Budget Builder',color:'#087758',
   ids:['zero','balance','paycheck','needs','irregular'],
   icon:'M24 24h52v54H24z M24 39h52 M34 51l4 4 7-8 M53 52h12 M34 65l4 4 7-8 M53 66h12',
   practice:['Dinner before payday','You have $900. Rent of $800 and a $40 phone bill come out before payday. How would you handle dinner?',60,
     [['Go out for $75',-15,'You would be $15 short after the phone bill.'],['Suggest a $25 meal',35,'This leaves $35 for anything else before payday.'],['Eat at home for $0 extra',60,'All $60 remains available after both bills.']],'Left before payday']},
  {title:'Financial Security',badge:'Safety Net Champion',color:'#1469ab',
   ids:['ef','unexpected','overdraft','fraud','setback'],
   icon:'M50 16L78 27V45Q78 69 50 84Q22 69 22 45V27Z M36 48l10 10 19-21',
   practice:['Rebuild after a repair','A repair takes $300 from a $500 fund. What could you set aside on each of your next four paydays?',500,
     [['$25 each payday',300,'Four deposits rebuild $100 of the reserve.'],['$50 each payday',400,'You would be $100 below the old balance.'],['$75 each payday',500,'That restores the fund if the deposits fit your budget.']],'Fund after four deposits']},
  {title:'Credit & Debt Management',badge:'Credit Strategist',color:'#6743a4',
   ids:['credit101','creditcost','creditscore','report','auto'],
   icon:'M19 29Q19 23 25 23H75Q81 23 81 29V71Q81 77 75 77H25Q19 77 19 71Z M20 40H80 M30 62H45 M64 62H70',
   practice:['Compare car offers','The down payment and fees are the same. Which payment schedule would you choose?',25200,
     [['$350 × 72 months',25200,'The extra year adds $1,200 compared with the other offer.'],['$400 × 60 months',24000,'This costs $50 more each month and $1,200 less overall.']],'Total of payments']},
  {title:'Building Wealth',badge:'Wealth Builder',color:'#9a5413',
   ids:['assets','compound','time','retire','grow'],
   icon:'M22 22V78H80 M32 61L47 44L58 52L78 25 M59 25H78V44',
   practice:['Try an employer match','Your employer matches half of what you contribute, up to 4% of $2,000 in eligible pay. Choose your contribution.',160,
     [['Contribute $40',60,'Your employer adds $20.'],['Contribute $80',120,'The $40 match reaches the limit.'],['Contribute $120',160,'You save more, but the match stays at $40.']],'Total contributed this payday']},
  {title:'Financial Stewardship',badge:'Purposeful Planner',color:'#a83b59',
   ids:['pay','subs','debt','give','couples'],
   icon:'M50 77L23 50C3 23 38 10 50 34C62 10 97 23 77 50Z M35 49H44L50 42L56 55L62 49H69',
   practice:['Make room for a goal','You want $240 in one year. You have two unused subscriptions costing $8 and $12 per month. Assume no cancellation fees.',240,
     [['Cancel the $8 plan',96,'Redirecting $8 a month leaves $144 to find.'],['Cancel the $12 plan',144,'Redirecting $12 a month leaves $96 to find.'],['Cancel both',240,'Moving both amounts to savings each month meets the goal.']],'Available to redirect over a year']}
];
const byId = Object.fromEntries(lessons.map(l=>[l.id,l]));
function completed(path,learned) {return path.ids.filter(id=>learned[id]).length;}
function recommend(learned,signals) {
  const rules=[
    [signals.short,['paycheck','overdraft','balance'],'Your forecast dips below your cushion.'],
    [signals.dining,['needs','zero'],'Dining out is over this month’s limit.'],
    [signals.card,['creditcost','debt'],'You listed a card balance with a positive APR.'],
    [signals.subscription,['subs'],'Your plan includes a recurring subscription.'],
    [signals.funded,['compound','time','retire'],'You reached your emergency fund target.']
  ];
  for (const [match,ids,reason] of rules) {
    const id=match && ids.find(k=>!learned[k]);
    if(id) return {lesson:byId[id],reason};
  }
  const pending=paths.filter(p=>completed(p,learned)<p.ids.length);
  const path=pending.find(p=>completed(p,learned))||pending[0];
  return path?{lesson:byId[path.ids.find(k=>!learned[k])],reason:(completed(path,learned)?'Continue ':'Start ')+path.title+'.'}:null;
}
root.TakeControlAcademy={lessons,paths,byId,completed,recommend};
})(globalThis);

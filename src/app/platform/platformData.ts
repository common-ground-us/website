// Auto-generated from the approved Common Ground Platform artifact (v61). Data verbatim.

export const GP="Government Performance",
  MIP="Money in Politics",
  HC="Healthcare",
  IM="Immigration & Border",
  FR="An Honest System",
  OSR="Opportunity & Self-Reliance",
  GUN="Gun Safety",
  ELEC="Secure & Fair Elections",
  ENV="Environment & Energy";

export interface SrcRef { l: string; h?: string }
export interface Row {
  pol?: string; act?: string;
  s?: number; r?: number | string; d?: number | string;
  bar?: string; tier?: string;
  src?: SrcRef; status?: string; pill?: string; statusText?: string;
  bill?: string; billHref?: string; note?: string; showNote?: boolean;
  rdtext?: string; below?: boolean; sn?: string; empty?: string;
}
export interface Sub { dim?: string; actor?: string; rows?: Row[]; empty?: string }
export interface Dim { nm: string; ds: string }
export interface Grid { harms: Dim[]; actors: string }
export interface ChartRef { href: string; label: string; context?: string }
export interface Plank {
  name: string; idx: string; color: string;
  tag?: string; sketch?: boolean;
  chart?: ChartRef; chart2?: ChartRef; chart3?: ChartRef; chart4?: ChartRef;
  lede?: string; dims?: Dim[]; dimcols?: string; grid?: Grid; after?: string;
  subs: Sub[];
}

export const planks: Plank[] = [
{
  name:GP, idx:"Plank 1", color:"gp", tag:"Is government serving the people — or itself?",
  chart:{href:"CommonGround_GovAlignment_v1.html",label:"The problem, measured: whose preferences become policy?",context:"Who is being served? Across 1,779 policy questions, average citizens had little or no independent influence on federal policy; economic elites and organized interest groups had substantial influence (Gilens &amp; Page). Of 103 key issues from 2006 to 2022, 43 never passed because they never got a recorded vote (Ansolabehere &amp; Kuriwaki)."},
  lede:"Political scientists Martin Gilens and Benjamin Page examined <b>1,779 federal policy questions</b> from 1981 to 2002, comparing what average Americans wanted with what the affluent and organized interest groups wanted — and with what Congress actually did. Where their preferences differed, the preferences of average citizens had <b>little or no independent effect</b> on what became law, while economic elites and organized interest groups had <b>substantial influence</b>. A 2026 study of 103 key issues found that <b>43 never passed because they never got a recorded vote</b>. That's the performance problem, measured — and a big part of why trust runs so low. The question underneath is the plainest one: does government <b>work as promised</b> — for the people, or only for the well-connected?",
  dims:[
    {nm:"Trust", ds:"Does my representative actually care, and represent me well? Who is being served?"},
    {nm:"Effectiveness", ds:"Can government get things done, or is it stuck in gridlock? Many of the other planks address how the US performs across several different domains."},
    {nm:"Ethics", ds:"Does it act with integrity — or enrich itself?"},
  ],
  after:"Where people across the spectrum agree is on <b>integrity</b> — a government that lives by the rules it sets for everyone else. Holding Supreme Court justices to the same ethics code as other judges (<b>85%</b>) and term limits for Congress (<b>82%</b>) both draw supermajorities in <i>both</i> parties, because nobody, left or right, thinks the powerful should get a private set of rules.",
  subs:[
    {dim:"Ethics", actor:"the official", rows:[
      {pol:"Ban members of Congress from trading individual stocks",act:"Official",s:76,r:78,d:75,bar:"yes",src:{l:"Program for Public Consultation, 2026",h:"https://publicconsultation.org"},status:"win",pill:"✓ Passed House",statusText:"Passed House Jul 22, 2026; Senate cloture failed 53–47, Sept 30, 2026; passed House again Dec 9, 2026, 296–126; the Senate did not act before the Congress ended",bill:"stock-trading ban",billHref:"https://www.politico.com/live-updates/2026/07/22/congress/house-votes-to-restrict-congress-ability-to-purchase-and-sell-stocks-01008697"},
      {pol:"Require Supreme Court justices to follow the same ethics rules as other federal judges",act:"Official",s:85,r:87,d:86,bar:"yes",tier:"platform",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2026",h:"https://publicconsultation.org/common-ground/the-national-common-ground/"},bill:"SCERT Act *",note:"Uses the “same rules as other judges” wording (<b>87% R · 86% D</b>); a broader “binding ethics code” framing polls lower. The stronger, more neutral wording is the one shown."},
      {pol:"Term limits for members of Congress (const. amendment)",act:"Official",s:82,r:85,d:83,bar:"yes",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2026",h:"https://publicconsultation.org/united-states/congressional-term-limits/"},bill:"H.J.Res (various)"},
    ]},
    {empty:"Trust & Effectiveness — framing dimensions here; no bipartisan-supermajority policy in the pool yet."},
  ],
},
{
  name:MIP, idx:"Plank 2", color:"mip", tag:"Political power should track votes, not wallets.",
  chart:{href:"CommonGround_ElectionCostPerVoter_v1.html",label:"The problem, measured: the cost of our elections",context:"In 2024, American federal campaigns spent about $60 for every eligible voter; Britain, France and Canada each spent less than $4."},
  chart2:{href:"CommonGround_CallTime_v2.html",label:"A second look: a member's working day",context:"Raising that money is a job in itself: new House members have been advised to spend about four hours a day dialing donors, and members of both parties say three to five hours is typical. The money comes from very few people — about one adult in eighty giving more than $200 in 2024, with 300 billionaire families supplying nearly a fifth of all contributions."},
  chart3:{href:"CommonGround_CampaignLength_v1.html",label:"A third look: how long our campaigns run",context:"Other democracies limit the campaign to a few weeks. The US has no limit, and campaigns run for years."},
  lede:"US federal campaigns spent about <b>$60 per eligible voter</b> in 2024; Britain, France and Canada each spent less than $4. And the US is the only peer democracy with <b>no limit on campaign length</b> — other democracies limit the campaign to a few weeks, while US campaigns run for years. The worry underneath is simple: that political power follows money instead of votes. A member who must raise millions depends on those who can give it; members of both parties describe three to five hours a day of call time as typical, and both keep call suites near the Capitol. (DCCC orientation guidance, 2013; Huffington Post, 2013; OpenSecrets/FEC via the New York Times, 2026.)",
  grid:{
    harms:[
      {nm:"Influence", ds:"Money buys outcomes out of proportion to votes."},
      {nm:"Access", ds:"Money decides who can even run and be heard."},
      {nm:"Transparency", ds:"You can't see who's paying — dark money."},
    ],
    actors:"Who a fix can target: the <b>donor</b> (individual or corporate), the <b>middleman</b> (PACs, lobbyists), and the <b>candidate or official</b>.",
  },
  after:"The strongest, least partisan ground is <b>transparency</b> — Republicans back disclosing political money at 77–85%. It's also the most durable, because disclosure laws are written to survive court challenges. A constitutional amendment to overturn <b>Citizens United</b> now clears the Platform bar (82% overall, including 82% of Republicans), but amending the Constitution is a steep hill — and history shows why the fix has to be built to last: Congress <i>did</i> pass campaign-finance reform in 2002 (McCain-Feingold), and the Supreme Court struck it down in 2010. Public financing, by contrast, doesn't yet clear the bar — a real frustration without an agreed fix.",
  subs:[
    {dim:"Transparency", actor:"donor & intermediary", rows:[
      {pol:"Increase disclosure requirements — corporate/union/group spending, TV & radio ad buyers, and federal contractors",act:"Intermediary / donor",s:83,r:85,d:85,bar:"yes",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2026",h:"https://publicconsultation.org/common-ground/the-national-common-ground/"},bill:"DISCLOSE / Honest Ads Acts"},
      {pol:"Register large donors ($10k+) with the FEC",act:"Donor",s:82,r:77,d:88,bar:"yes",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2018",h:"https://publicconsultation.org/wp-content/uploads/2020/04/Campaign_Finance_Report_0518.pdf"},bill:"—",note:"Not in the 2026 core set — carried from Program for Public Consultation 2018."},
      {pol:"Verify donor identity to block fraud / foreign donations",act:"Donor",s:79,r:85,d:77,bar:"yes",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2018",h:"https://publicconsultation.org/wp-content/uploads/2020/04/Campaign_Finance_Report_0518.pdf"},bill:"—",note:"Not in the 2026 core set — carried from Program for Public Consultation 2018."},
    ]},
    {dim:"Influence", actor:"donor", rows:[
      {pol:"Ban foreign money in state / local ballot measures",act:"Donor",s:80,r:77,d:84,bar:"yes",status:"win",pill:"✓ Passed House",statusText:"Passed House unanimously; the Senate did not act before the Congress ended",src:{l:"Program for Public Consultation, 2021",h:"https://publicconsultation.org/united-states/foreign-funding-of-ballot-initiatives/"},bill:"H.R. 3535 — Stop Foreign Funds in Elections Act"},
      {pol:"Amend Constitution to overturn Citizens United / regulate spending",act:"Donor / intermediary",s:82,r:82,d:85,bar:"yes",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2026",h:"https://publicconsultation.org/common-ground/the-national-common-ground/"},bill:"Democracy For All Amdt *",note:"PPC national survey, February 2026: <b>82% overall, 82% R</b> — now clears the Platform (up from 66% R in 2018). The catch is feasibility: a constitutional amendment is a steep road, so the durable complement is court-proof disclosure legislation."},
    ]},
    {dim:"Lobbying & the revolving door", actor:"the intermediary channel of influence", rows:[
      {pol:"Lifetime ban on foreign-government lobbying (senior officials)",act:"Intermediary",s:71,r:71,d:74,bar:"yes",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2022",h:"https://publicconsultation.org/united-states/large-bipartisan-majority-favors-increasing-lobbying-restrictions-on-former-members-of-congress-and-other-government-officials/"},bill:"PURE Executive Act *"},
      {pol:"Extend senior-staff lobbying waiting period 1→2 yrs",act:"Intermediary / official",s:74,r:75,d:75,bar:"yes",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2022",h:"https://publicconsultation.org/united-states/large-bipartisan-majority-favors-increasing-lobbying-restrictions-on-former-members-of-congress-and-other-government-officials/"},bill:"H.R. 414 *"},
      {pol:"Extend executive-branch lobbying restriction to 5 yrs",act:"Official",s:71,r:72,d:72,bar:"yes",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2022",h:"https://publicconsultation.org/united-states/large-bipartisan-majority-favors-increasing-lobbying-restrictions-on-former-members-of-congress-and-other-government-officials/"},bill:"S. 751 *"},
      {pol:"Extend congressional lobbying ban 2→5 yrs",act:"Official",s:65,r:65,d:67,bar:"bord",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2022",h:"https://publicconsultation.org/united-states/large-bipartisan-majority-favors-increasing-lobbying-restrictions-on-former-members-of-congress-and-other-government-officials/"},bill:"H.R. 414 / S. 751 *",note:"R 65% — just under ⅔"},
    ]},
    {dim:"Access", actor:"donor — bipartisan majority; Congress could add", rows:[
      {pol:"Small-donor tax credit (up to $50)",act:"Donor",s:67,r:63,d:72,bar:"no",tier:"majority",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2026",h:"https://publicconsultation.org/common-ground/the-national-common-ground/"},bill:"—"},
      {pol:"Small-donor 6:1 public matching (Durbin plan)",act:"Donor",s:60,r:58,d:73,bar:"no",tier:"majority",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2018",h:"https://publicconsultation.org/wp-content/uploads/2020/04/Campaign_Finance_Report_0518.pdf"},bill:"S. 1538 *"},
      {pol:"Bar members from direct fundraising (Stop Act)",act:"Official",s:55,r:51,d:58,bar:"no",tier:"majority",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2018",h:"https://publicconsultation.org/wp-content/uploads/2020/04/Campaign_Finance_Report_0518.pdf"},bill:"H.R. 528 *"},
    ]},
  ],
},
{
  name:HC, idx:"Plank 3", color:"hc", tag:"We pay the most and get the least.",
  chart:{href:"CommonGround_Healthcare_ValueGap_v1.html",label:"The problem, measured: the health value gap",context:"We pay nearly twice what peer nations do per person and live 3.7 years less — the most expensive system, the worst outcome in life expectancy. Not all of the life-expectancy gap comes from health care: Americans die more often from drug overdoses, firearms, car crashes and the diseases of obesity, mostly before age 50. All of the spending gap does."},
  chart2:{href:"CommonGround_MaternalInfant_v1.html",label:"A second look: mothers and infants",context:"The US has the highest maternal and infant mortality among peer democracies. The country has begun to fix it: 49 states and DC now cover a full year of postpartum Medicaid, a bipartisan change."},
  lede:"The problem here isn't only cost — it's that we pay more and get less. The U.S. spends <b>nearly twice as much</b> per person as comparable wealthy countries ($14,775 vs. $7,860) and yet lives <b>3.7 years less</b> (79.0 vs. 82.7). So ask it plainly: does the most expensive health system in the world <b>work as promised</b>? On these numbers, no. Every policy here aims at closing that gap. A second look at outcomes tells the same story: the US has the highest <b>maternal</b> (18.6 per 100,000) and <b>infant</b> (5.6 per 1,000) mortality among peer democracies. The country has begun to fix this — 49 states and DC now cover new mothers under Medicaid for a full year after birth, a change made by Republican and Democratic legislatures alike. (No neutral poll yet shows two-thirds of Republicans for a specific fix, so it isn't a Platform row.)",
  dims:[
    {nm:"Cost / affordability", ds:"What you actually pay — drug prices, hospital prices, out-of-pocket caps."},
    {nm:"Innovation & patents", ds:"What taxpayers fund and who profits — patent reform, generics, pay-to-delay deals."},
    {nm:"Access / coverage", ds:"Who's covered and protected when they get sick."},
  ],
  after:"The common thread is <b>value</b> — you should get what you pay for. That's why agreement crosses party lines on the concrete fixes: capping drug prices, banning surprise medical bills, protecting people with pre-existing conditions. One genuine wedge sits outside this plank — abortion coverage — so the coverage items here are the ones both sides can actually back.",
  subs:[
    {dim:"Cost / affordability", actor:"pharma & providers", rows:[
      {pol:"Let Medicare negotiate prescription drug prices",act:"Government / pharma",s:85,r:77,d:92,bar:"yes",status:"win",pill:"✓ Enacted",statusText:"Inflation Reduction Act 2022 · first negotiated prices in effect 2026",src:{l:"KFF Health Tracking Poll, Sept 2024",h:"https://www.kff.org/medicare/kff-health-tracking-poll-september-2024-support-for-reducing-prescription-drug-prices-remains-high/"},bill:"IRA 2022 (P.L. 117-169)",note:"Registered voters; Independents 89% (KFF, Sept 2024). The earlier 90% figure had no clear source and is retired."},
      {pol:"Cap drug prices to what other developed countries pay",act:"Pharma",s:86,r:90,d:86,bar:"yes",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2026",h:"https://publicconsultation.org/common-ground/the-national-common-ground/"},bill:"“most-favored-nation” (exec. proposals)"},
      {pol:"Cap insulin at $35 / month for everyone",act:"Pharma / insurers",s:77,r:70,d:84,bar:"yes",status:"Enacted for Medicare (IRA 2022); extension to all insurance pending",src:{l:"KFF Sept 2024",h:"https://www.kff.org/medicare/kff-health-tracking-poll-september-2024-support-for-reducing-prescription-drug-prices-remains-high/"},bill:"IRA 2022 (Medicare)",note:"R 70% — clears ⅔, just. Expanding the Medicare cap to all insurance."},
      {pol:"Cap annual out-of-pocket drug costs ($2,000)",act:"Insurers",s:69,r:58,d:83,bar:"bord",status:"Enacted for Medicare (in effect 2025); extension pending",src:{l:"KFF Sept 2024",h:"https://www.kff.org/medicare/kff-health-tracking-poll-september-2024-support-for-reducing-prescription-drug-prices-remains-high/"},bill:"IRA 2022 (Medicare)",note:"R 58% — over half but under ⅔, so Bipartisan majority, not Platform. (Already enacted for Medicare.)"},
    ]},
    {dim:"Innovation & patents", actor:"pharma / government", rows:[
      {pol:"Revoke patents on unaffordable drugs developed with federal funds",act:"Government / pharma",s:73,r:"70–75",d:"79–84",bar:"yes",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2024",h:"https://publicconsultation.org/swing-six/healthcare-drugpricing/"},bill:"march-in rights (Bayh-Dole)"},
      {pol:"Ban “pay-to-delay” deals that keep generics off the market",act:"Pharma",s:76,r:79,d:77,bar:"yes",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2026",h:"https://publicconsultation.org/swing-six/healthcare-drugpricing/"},bill:"FTC action / legislation"},
    ]},
    {dim:"Access / coverage", actor:"insurers", rows:[
      {pol:"Fund low-cost / free substance-abuse treatment ($13B)",act:"Government",s:75,r:69,d:83,bar:"yes",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2026",h:"https://publicconsultation.org/common-ground/the-national-common-ground/"},bill:"—"},
      {pol:"Renew enhanced ACA premium subsidies",act:"Government / insurers",s:81,r:73,d:90,bar:"yes",status:"Temporary — enhanced subsidies expired end 2025",src:{l:"Program for Public Consultation, 2026",h:"https://publicconsultation.org/common-ground/the-national-common-ground/"},bill:"—"},
    ]},
    {empty:"Already enacted here: protection for pre-existing conditions, and a ban on surprise medical bills (the No Surprises Act)."},
  ],
},
{
  name:IM, idx:"Plank 4", color:"im", tag:"A system that works — secure and orderly, for everyone.",
  chart:{href:"CommonGround_ImmigrationBacklog_v2.html",label:"The problem, measured: the court backlog",context:"Just under 3 million cases are pending and the average has already waited roughly 940 days — a system failing on its own terms (TRAC, October 2026; wait as of July 2026)."},
  lede:"Immigration is one of the country's loudest fights and the one with the least apparent agreement. But underneath the identity battles is a question both sides answer the same way: does the system <b>work as promised</b>? Right now it doesn't — the immigration courts are sitting on <b>just under 3 million</b> pending cases, the average waiting <b>roughly 940 days</b> (TRAC, October 2026; wait as of July 2026). Even if we have the policy we want, our execution is terrible. Start from whether the system works, and the common ground appears.",
  dims:[
    {nm:"Border security & control", ds:"Agents, surveillance, and stopping fentanyl — broadly backed across the board."},
    {nm:"Processing & the courts", ds:"Fix the broken process, not just the headcount — decide cases quickly and fairly."},
    {nm:"Legal immigration & work", ds:"Enforcement paired with legal channels — verify employees, and enough work visas to meet real demand."},
  ],
  after:"The surprise is how much agreement appears once the question is simply whether it works. Even hiring more immigration judges and staff to clear the backlog draws <b>73% of Republicans</b> — because people experience the backlog as broken <b>order</b>, not partisan overreach. And even the status of the undocumented, long treated as untouchable, clears when it's concrete: a path to citizenship for Dreamers draws <b>76% of Republicans</b>. The one discipline this plank keeps is holding security <b>and</b> order together — drop either half and it reads as coded to one side.",
  subs:[
    {dim:"Border security & control", actor:"enforcement", rows:[
      {pol:"Add Border Patrol agents & surveillance technology",act:"Enforcement",s:70,r:74,d:71,bar:"yes",status:"In the 2024 bipartisan Senate bill — <span style='color:var(--warn)'>blocked Feb 2024</span>",src:{l:"Program for Public Consultation, 2024",h:"https://publicconsultation.org/immigration/swing-state-survey-majorities-favor-path-to-citizenship-over-mass-deportation-while-strengthening-the-border/"},bill:"2024 border deal",billHref:"https://forumtogether.org/article/border-security-and-asylum-reform-in-the-emergency-national-security-supplemental-appropriations-act-2024-bill-explainer/"},
      {pol:"Deport undocumented immigrants who have been convicted of a crime",act:"Enforcement / courts",s:85,r:94,d:79,bar:"yes",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2026",h:"https://publicconsultation.org/common-ground/the-national-common-ground/"},bill:"—"},
    ]},
    {dim:"Processing & the courts", actor:"the system / courts", rows:[
      {pol:"Hire more immigration judges &amp; staff to speed up asylum decisions &amp; clear the backlog",act:"Courts / system",s:76,r:73,d:83,bar:"yes",status:"Funded in the 2024 bill (asylum-officer &amp; judge teams) — <span style='color:var(--warn)'>blocked Feb 2024</span>",src:{l:"Program for Public Consultation, 2026",h:"https://publicconsultation.org/immigration/swing-state-survey-majorities-favor-path-to-citizenship-over-mass-deportation-while-strengthening-the-border/"},bill:"2024 border deal",billHref:"https://forumtogether.org/article/border-security-and-asylum-reform-in-the-emergency-national-security-supplemental-appropriations-act-2024-bill-explainer/",note:"Even a government-headcount fix clears the bar: <b>73% R · 83% D</b>. The backlog reads as broken order, not partisan overreach."},
    ]},
    {dim:"Legal immigration & work", actor:"employers / workers", rows:[
      {pol:"Require E-Verify paired with more work visas",act:"Employers / workers",s:83,r:82,d:84,bar:"yes",status:"Legal-visa expansion was in the 2024 bill — blocked; E-Verify mandate pending",src:{l:"Program for Public Consultation, 2024",h:"https://publicconsultation.org/immigration/swing-state-survey-majorities-favor-path-to-citizenship-over-mass-deportation-while-strengthening-the-border/"},bill:"partly 2024 border deal",billHref:"https://forumtogether.org/article/border-security-and-asylum-reform-in-the-emergency-national-security-supplemental-appropriations-act-2024-bill-explainer/"},
      {pol:"Require E-Verify alone (without the visa expansion)",act:"Employers",s:68,r:64,d:74,bar:"bord",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2024",h:"https://publicconsultation.org/immigration/swing-state-survey-majorities-favor-path-to-citizenship-over-mass-deportation-while-strengthening-the-border/"},bill:"—",note:"R 64% — just under ⅔ on its own"},
    ]},
    {dim:"Status of the undocumented", actor:"once thought the wedge — it clears when framed concretely", rows:[
      {pol:"Path to citizenship for Dreamers (brought as children)",act:"—",s:83,r:76,d:90,bar:"yes",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2026",h:"https://publicconsultation.org/common-ground/the-national-common-ground/"},bill:"—",note:"Framed for Dreamers, the path draws <b>76% of Republicans</b> — not the wedge the generic “amnesty vs. deportation” framing implies."},
      {pol:"Path to legal status for long-term undocumented with no criminal record",act:"—",s:77,r:69,d:87,bar:"yes",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2026",h:"https://publicconsultation.org/common-ground/the-national-common-ground/"},bill:"—"},
    ]},
    {dim:"Excluded — the wedge", actor:"where the balance test fails", rows:[
      {pol:"Border wall (~$25 billion)",act:"—",s:55,rdtext:"Democrats opposed",bar:"no",status:"Wedge — fails the balance test",src:{l:"Program for Public Consultation, 2024",h:"https://publicconsultation.org/immigration/swing-state-survey-majorities-favor-path-to-citizenship-over-mass-deportation-while-strengthening-the-border/"},bill:"—",below:true},
    ]},
  ],
},
{
  name:FR, idx:"Plank 5", color:"fr", tag:"An honest system — the rules are what they claim to be, and apply to everyone.",
  chart:{href:"CommonGround_TopShareToggle_v1.html",label:"The problem, measured: income concentration",context:"The top 1% receive about 20.7% of national income here, against the 12–13% share in Germany, Britain, Canada and France. That's a design choice we are making."},
  chart2:{href:"CommonGround_ProductivityPay_v2.html",label:"A second look: the productivity–pay gap",context:"Worker productivity (output per hour) is up about 140% since 1979; a typical full-time worker's real pay is up about 13%."},
  chart3:{href:"CommonGround_TaxStatutory_v1.html",label:"A third look: taxes on work vs. wealth",context:"Work is taxed harder than wealth: a top salary at 37%, long-term capital gains and dividends at up to 23.8%, and gains held until death at 0%."},
  chart4:{href:"CommonGround_TaxRules_v2.html",label:"A fourth look: what goes untaxed, and what goes unpaid",context:"Gains passed on at death ($72.5B a year) and carried interest ($1–10B) are rules in the code; the ~$175B a year the top 1% owe but don't pay is evasion, not a rule."},
  lede:"This isn't about fairness or redistribution — that's not where the consensus is — it's about honesty. The problem isn't any one person using a loophole; it's a set of rules that quietly lets the connected out while telling everyone else to play it straight. The <b>top 1% receive about 21% of national income</b> in the US — more than in any other wealthy democracy; in Germany, Britain, Canada and France the share is 12 to 13% (World Inequality Database, 2024). This isn't a case for equal outcomes; it's a question of whether <b>the rules apply to everyone</b>. A second look: worker productivity (output per hour) is up about <b>140%</b> since 1979, while a typical full-time worker's real pay is up about <b>13%</b>. The gap has four parts — a falling labor share, pay going to the top of the scale, more pay taken as benefits, and prices of what workers buy rising faster than prices of what they produce (the factors compound, so each is measured after the ones before). Workers helped build those gains and once shared in them; then they stopped getting their share. The rules tilt the same way: a top salary is taxed at 37% plus payroll tax, while long-term capital gains and dividends top out at 23.8% — and gains held until death face no income tax at all, because the heirs' cost basis is reset. Growth in wealth isn't taxed until the asset is sold; ProPublica found the 25 richest Americans' fortunes grew by <b>$401 billion</b> over five years while they paid <b>$13.6 billion</b> in income tax. Two of these are rules; the roughly <b>$175 billion a year</b> the top 1% owe but don't pay is evasion, not a rule.",
  dimcols:"two",
  dims:[
    {nm:"An honest tax code", ds:"The rules are what they claim to be — no special escape hatches; everyone pays what they actually owe."},
    {nm:"Honest pay for work", ds:"Workers get the wages they earned — wage theft is cheating, plain and simple."},
    {nm:"Honest markets", ds:"No hidden fees, no rigging, no lock-in — the price is the price."},
  ],
  after:"This is why it works across the aisle: closing a loophole isn't class war — it's making the tax code <b>mean what it says</b>. An honest system, <b>not equal outcomes.</b> The clearest proof is carried interest: the specific loophole draws <b>70% of Republicans</b>, while the abstract slogan “make the rich pay their fair share” splits the country <b>41 to 81</b>.",
  subs:[
    {dim:"An honest tax code", actor:"everyone pays what they actually owe", rows:[
      {pol:"Close the carried-interest loophole",act:"Tax code",s:73,r:70,d:78,bar:"yes",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2026",h:"https://publicconsultation.org"},bill:"—",note:"The concrete loophole polls bipartisan (70 R). The <i>general</i> “wealthy/corporations don't pay their fair share” frustration is lopsided — Pew Jan 2026: 61% overall but <b>41 R / 81 D</b> — so the abstract framing is <b>not</b> a Platform item; the specific fix is."},
      {pol:"Wealth tax: 2% over $50M, 3% over $1B",act:"High-wealth households",s:80,r:72,d:88,bar:"no",tier:"excluded",status:"Set aside due to workability concerns",src:{l:"Program for Public Consultation",h:"https://publicconsultation.org"},bill:"—",note:"Clears on popularity (<b>72 R · 88 D</b>), but dropped on policy-design grounds — capital flight and enforceability make it unlikely to work as intended."},
      {pol:"Raise the corporate tax rate",act:"Corporations",s:63,rdtext:"majority; R lower",bar:"no",tier:"majority",status:"Not yet assessed",src:{l:"Pew 2025"},bill:"—"},
      {pol:"Raise taxes on incomes over $400k",act:"High earners",s:58,rdtext:"majority; R lower",bar:"no",tier:"majority",status:"Not yet assessed",src:{l:"Pew 2025"},bill:"—"},
    ]},
    {dim:"Honest pay for work", actor:"you get the wages you earned", rows:[
      {empty:"<b>Wage theft — the harm, measured.</b> Minimum-wage violations alone cost workers an estimated <b>~$15 billion a year</b> — more than all the property crime reported to the FBI — and nearly <b>$1 billion</b> in stolen wages was recovered for workers in 2025 (EPI, 2017; 2026). Shown here as a <b>diagnostic, not a scored row</b>: enforcement is broadly popular, but there's no gold-standard party-split poll to place it on the Platform."},
      {pol:"Raise the federal minimum wage above $7.25",act:"Employers / workers",s:94,r:90,d:97,bar:"yes",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2026",h:"https://publicconsultation.org/common-ground/the-national-common-ground/"},bill:"—",note:"PPC national survey, February 2026: 94% (90 R · 97 D). The plain “raise it above $7.25” question clears two-thirds of both parties; a specific $15 target does not."},
    ]},
    {dim:"Honest markets", actor:"no rigging through monopoly", rows:[
      {pol:"Ban junk / hidden fees",act:"Corporations",rdtext:"advocacy polls only",bar:"yes",tier:"candidate",status:"Split unconfirmed",src:{l:"no gold-standard poll"},bill:"—",note:"Strong bipartisan by reputation, but the only polling is advocacy/industry (Economic Liberties / Lake) — no Pew/Gallup/NORC party split. Candidate, not counted on the Platform."},
      {pol:"Guarantee the right to repair what you own",act:"Corporations",rdtext:"advocacy polls only",bar:"yes",tier:"candidate",status:"Split unconfirmed",src:{l:"no gold-standard poll"},bill:"—",note:"Only industry/advocacy polling (iFixit / PIRG / auto coalitions). Candidate, not counted on the Platform."},
      {pol:"Antitrust action against dominant firms",act:"Corporations",rdtext:"split unconfirmed",bar:"yes",tier:"candidate",status:"Split unconfirmed",src:{l:"no gold-standard poll"},bill:"—",note:"No cited Pew/Gallup/NORC party split. Candidate, not counted on the Platform."},
    ]},
    {empty:"Not on the Platform: the $50M/$1B wealth tax (above) clears on popularity but was dropped on workability grounds. The three candidate rows are bipartisan by reputation but lack a gold-standard party split — not counted until confirmed."},
  ],
},
{
  name:OSR, idx:"Plank 6", color:"col", tag:"A hand up: invest in people so they can stand on their own.",
  chart:{href:"CommonGround_FloorVsGDP_v1.html",label:"The problem, measured: richer than all but two peers, no better a floor",context:"Richer per person than every peer but Norway and Switzerland, yet the poorest tenth are no better off than in Britain, Germany or France. The floor is the first rung — a hand up early is cheaper than a safety net later."},
  chart2:{href:"CommonGround_MobilityDecline_v1.html",label:"A second look: the fading American Dream",context:"About 90% of Americans born in 1940 grew up to out-earn their parents. For those born in the 1980s it was about half, or roughly two-thirds on the most generous accounting. Either way, the near-certainty is gone."},
  chart3:{href:"CommonGround_OldAgePoverty_v1.html",label:"A third look: old-age poverty, US vs. peers",context:"Among Americans 65 and older, 22.8% live on less than half the median income, versus an OECD average of 14.2%."},
  lede:"The US is <b>richer per person than every peer but Norway and Switzerland</b>, yet its poorest tenth are no better off than Britain's, Germany's or France's (Luxembourg Income Study, 2020–24). The floor is the first rung: children whose families had steady food, income and housing grew up to earn more, work more and need less help — a hand up early is cheaper than a safety net later. The chance to climb has narrowed too: about <b>90%</b> of Americans born in 1940 grew up to out-earn their parents; for those born in the 1980s it was about <b>half</b> (roughly two-thirds on the most generous accounting). Either way, the near-certainty is gone. And at the end of a working life, old-age poverty runs higher here than across the OECD. This plank invests in people so they can stand on their own — a hand up, not a handout.",
  dimcols:"two",
  dims:[
    {nm:"Opportunity & skills", ds:"A real chance to get ahead — apprenticeships, training, infrastructure, and affordable paths up."},
    {nm:"A security floor", ds:"A floor so one setback isn't ruin — protect the safety net people paid into, so taking a risk isn't a gamble with everything."},
  ],
  after:"The tone is <b>hope, not grievance.</b> Conservatives back these as <b>investments that build self-reliance and reduce dependency</b> — not handouts — which is what keeps them bipartisan. The proof is in the safety-net rows: the same “higher earners pay a bit more” idea draws <b>79% of Republicans</b> when it's “fund Social Security,” but far fewer when it's “tax the rich.” Same policy, honest framing.",
  subs:[
    {dim:"Opportunity & skills", actor:"a real chance to get ahead", rows:[
      {pol:"Fund apprenticeships & job training",act:"Government / workers",rdtext:"split unconfirmed",bar:"yes",tier:"candidate",status:"Split unconfirmed",src:{l:"no gold-standard poll"},bill:"—",note:"Bipartisan by reputation (JFF and others), but no cited Pew/Gallup/NORC party split. Candidate, not counted on the Platform."},
      {pol:"Invest in infrastructure",act:"Government",rdtext:"broad bipartisan",bar:"yes",status:"win",pill:"✓ Enacted",statusText:"Bipartisan Infrastructure Law (2021) — passed with Republican votes",src:{l:"enacted 2021"},bill:"IIJA 2021"},
      {pol:"Subsidize childcare so it costs no more than 7% of family income",act:"Government",s:83,r:77,d:89,bar:"yes",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2026",h:"https://publicconsultation.org/common-ground/the-national-common-ground/"},bill:"—"},
    ]},
    {dim:"A security floor", actor:"a floor so a setback isn't ruin (Rawls)", rows:[
      {pol:"Protect Social Security benefits from cuts",act:"Government",s:79,r:77,d:83,bar:"yes",status:"Not yet assessed",src:{l:"Pew, April 2024"},bill:"—",note:"77% R · 83% D oppose cuts to Social Security benefits (Pew, April 2024). Medicare benefit cuts have no published two-thirds R/D split, so this row is narrowed to Social Security."},
      {pol:"Do NOT cut federal Medicaid funding",act:"Government",s:91,r:80,d:97,bar:"yes",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2026",h:"https://publicconsultation.org/common-ground/the-national-common-ground/"},bill:"—"},
      {pol:"Fund Social Security by raising the payroll cap (>$400k)",act:"High earners",s:79,r:77,d:83,bar:"yes",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2026",h:"https://publicconsultation.org/common-ground/the-national-common-ground/"},bill:"—",note:"77% R — the framing proof vs. “tax the rich.” (National figure; Program for Public Consultation swing-state ran higher.)"},
      {pol:"Means-test: trim benefits for the top 20%",act:"High earners",s:65,r:62,d:69,bar:"no",tier:"majority",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2026",h:"https://publicconsultation.org/common-ground/the-national-common-ground/"},bill:"—",note:"National 65% (62 R) — Bipartisan majority. (Program for Public Consultation swing-state ran far higher; the national number is the honest one.)"},
      {pol:"Gradually raise the retirement age (67→68)",act:"Government",s:56,r:58,d:55,bar:"no",tier:"majority",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2026",h:"https://publicconsultation.org/common-ground/the-national-common-ground/"},bill:"—",note:"National 56% — Bipartisan majority, not Platform."},
      {pol:"Raise the payroll tax rate (6.2%→6.5%)",act:"Workers / employers",s:62,r:61,d:66,bar:"no",tier:"majority",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2026",h:"https://publicconsultation.org/common-ground/the-national-common-ground/"},bill:"—",note:"National 62% — Bipartisan majority."},
      {pol:"Raise the Social Security minimum benefit (to 125% of poverty)",act:"Government",s:78,r:76,d:81,bar:"yes",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2026",h:"https://publicconsultation.org/common-ground/the-national-common-ground/"},bill:"—"},
    ]},
    {empty:"Set aside: student-debt cancellation and free-college-for-all lean Democratic — held out as wedges. Apprenticeships is a candidate — bipartisan by reputation, but no gold-standard party split yet."},
  ],
},
{
  name:GUN, idx:"Plank 7", color:"gun",
  tag:"Keep guns from dangerous people — the agreement the debate hides.",
  chart:{href:"CommonGround_MassShootings_v1.html",label:"The problem, measured: the US share of the developed world's public mass shootings",context:"A third of the developed world's population, three-quarters of its public mass shootings (36 countries, 2000–2022)."},
  lede:"The US has <b>one-third of the developed world's population and three-quarters of its public mass shootings</b> (36 developed countries, 2000–2022; Silva, Rockefeller Institute, 2024). Yet the agreed-upon problem isn't guns, and it isn't law-abiding owners — it's guns reaching people who are a <b>danger to others or to themselves</b>. <b>58% of gun deaths are suicides</b> (people in crisis), and most of the rest is interpersonal violence. Every Platform policy aims at that dangerous access. Frame it <b>people, not products</b> — which is why “keep guns from dangerous people” commands supermajorities while “ban this gun” does all the arguing.",
  dimcols:"two",
  dims:[
    {nm:"Danger to others", ds:"Keep guns from people who'd harm others — prohibited buyers, domestic abusers. Background checks are the gate."},
    {nm:"Danger to self", ds:"Step in when someone is in crisis — most gun deaths are suicides. Red-flag orders and secure storage buy time."},
  ],
  after:"<b>People, not products.</b> Republican support holds for keeping guns from dangerous people — background checks 70%, red-flag laws 66% — and only falls off a cliff at banning a whole category of gun (27%). Broad agreement on the specific fixes; a narrow fight on the symbolic ones. The pattern runs through the plank: aim at the dangerous person and their circumstances, not at law-abiding owners or the gun itself — that's where the agreement is. An assault-weapons ban and a national gun registry are where Republican voters draw the line.",
  subs:[
    {dim:"Danger to others", actor:"keep guns from those who'd harm others", rows:[
      {pol:"Background checks on private and gun-show sales",act:"the gate",s:81,r:70,d:92,bar:"yes",src:{l:"Pew 2021",h:"https://www.pewresearch.org/politics/2021/04/20/amid-a-series-of-mass-shootings-in-the-u-s-gun-policy-remains-deeply-divisive/"},status:"Not yet assessed",bill:"H.R. 18 (2025)",billHref:"https://www.congress.gov/bill/119th-congress/house-bill/18/text",note:"The flagship: closes the private-sale gap that lets prohibited buyers skip a check. Pew 2021 (70 R); Fox 2019 higher (87%, 89 R)."},
      {pol:"Bar firearms for those under a domestic-violence restraining order",act:"abusers",s:81,r:75,d:89,bar:"yes",status:"win",pill:"✓ Enacted",statusText:"Lautenberg Amendment 1996; extended to dating partners by the Bipartisan Safer Communities Act 2022; upheld in U.S. v. Rahimi 2024",src:{l:"Johns Hopkins 2023",h:"https://publichealth.jhu.edu/center-for-gun-violence-solutions/data/national-survey-of-gun-policy"},bill:"BSCA 2022 (P.L. 117-159)",billHref:"https://www.congress.gov/bill/117th-congress/senate-bill/2938",note:"81% overall, 75% R · 89% D (Johns Hopkins 2023); also enacted-bipartisan. An abuser's gun access makes intimate-partner homicide ~5× more likely (Campbell 2003)."},
      {pol:"Keep guns from people with serious mental illness",act:"the adjudicated dangerous",s:88,r:88,d:89,bar:"yes",src:{l:"Pew 2023",h:"https://www.pewresearch.org/politics/2023/06/28/americans-views-of-specific-gun-policy-proposals/"},status:"Not yet assessed",bill:"—"},
    ]},
    {dim:"Danger to self", actor:"step in during a crisis", rows:[
      {pol:"Red-flag laws — remove guns from people in crisis",act:"temporary removal",s:77,r:66,d:90,bar:"yes",src:{l:"Johns Hopkins 2025",h:"https://publichealth.jhu.edu/center-for-gun-violence-solutions/data/national-survey-of-gun-policy"},status:"Not yet assessed",showNote:true,bill:"H.R. 7599 (2026)",billHref:"https://www.congress.gov/bill/119th-congress/house-bill/7599",note:"R 66% — at the two-thirds line; included by decision. Aims squarely at the 58%: most red-flag petitions are self-harm cases."},
      {pol:"Require safe storage of firearms",act:"secure it",rdtext:"split unconfirmed",bar:"yes",tier:"candidate",src:{l:"Johns Hopkins 2025",h:"https://publichealth.jhu.edu/center-for-gun-violence-solutions/data/national-survey-of-gun-policy"},status:"Split unconfirmed",bill:"—",note:"74% overall (JHU 2025), but verification found no published R/D split — and gun-owner support sits at 62%, below the ⅔ bar (R support did rise ~4 pts since 2023). Without a confirmed Republican supermajority it can't sit on the Platform; held as a candidate, like the waiting period. A clean R/D “support safe-storage” figure would move it."},
      {pol:"Mandatory waiting period before purchase",act:"cool-off",rdtext:"split unconfirmed",bar:"yes",tier:"candidate",src:{l:"no clean R/D"},status:"Split unconfirmed",bill:"—",note:"Aims at impulsive suicide (the 58%). Popular overall, but no gold-standard R/D “support a waiting period” figure. Closest signal: Pew 2023 — only 45% of Republicans want to <i>shorten</i> waiting periods, so most aren't hostile — but that's not enough to place it on the Platform. Candidate."},
    ]},
    {dim:"Clears the bar — set aside on principle", actor:"supermajority support, but it cuts against a settled precedent", rows:[
      {pol:"Raise the minimum purchase age to 21",act:"—",s:79,r:69,d:90,bar:"no",tier:"excluded",src:{l:"Pew 2023",h:"https://www.pewresearch.org/politics/2023/06/28/americans-views-of-specific-gun-policy-proposals/"},status:"Set aside on principle",bill:"—",note:"Clears the Platform bar (<b>79%</b> — 69% R, 90% D), but set aside on principle: 18 is the age of adult responsibility everywhere else — voting, contracts, military service — so a categorical 21 cutoff is an age line, not a dangerousness screen. Congress could still adopt it, and nothing on this Platform stands in the way."},
    ]},
    {dim:"Excluded — the wedge issues", actor:"the product fight, not the person", rows:[
      {pol:"Assault-weapons ban",act:"ban a category of gun",s:52,rdtext:"R 27 · D 82 (2024)",bar:"no",src:{l:"Gallup 2024",h:"https://news.gallup.com/poll/653489/majorities-back-stricter-gun-laws-assault-weapons-ban.aspx"},status:"Not bipartisan — R 27%, and falling since 2019",bill:"H.R. 3115 (2025)",billHref:"https://www.congress.gov/bill/119th-congress/house-bill/3115",below:true},
      {pol:"Ban high-capacity magazines (10+ rounds)",act:"ban a category of hardware",s:62,rdtext:"R 45 · D 85 (2023)",bar:"no",status:"Not bipartisan — same product-ban pattern as the assault-weapons row",src:{l:"Pew 2023",h:"https://www.pewresearch.org/politics/2023/06/28/americans-views-of-specific-gun-policy-proposals/"},bill:"—",below:true},
    ]},
  ],
},
{
  name:ELEC, idx:"Plank 8", color:"elec",
  tag:"Easy to vote, hard to cheat — elections everyone can trust.",
  chart:{href:"CommonGround_WhoDrawsDistricts_v1.html",label:"The problem, measured: who decides redistricting?",context:"Of 42 democracies that elect legislators by district, 29 have an independent commission or election agency draw the lines; the US is one of only two (with Micronesia) that leave it to the states, and in 25 the legislature draws the map itself. As the saying goes, representatives choose their voters, instead of voters choosing their representatives."},
  lede:"Of <b>42 democracies</b> that elect their legislators by district, 29 have an independent commission or election agency draw the lines. The US is one of only two (with Micronesia) that leave it to the states, and in <b>25 states the legislature draws the map itself</b> (Pew, December 2025). As the saying goes, <i>representatives choose their voters, instead of voters choosing their representatives.</i> Trust has frayed too: fewer than <b>6 in 10</b> Americans now trust that votes are counted accurately, down from about two-thirds a decade ago — and that confidence swings with the <b>result</b>: after 2024, Republican faith in the count jumped once Trump won, while Democrats' slipped. When trust depends on winning, no outcome is broadly accepted. The way back is rules both sides trust <i>before</i> they know who wins.",
  dimcols:"two",
  dims:[
    {nm:"Run-the-election mechanics", ds:"The nuts and bolts both sides trust — photo ID, a paper trail to audit, and time to vote."},
    {nm:"The access-vs-security wedge", ds:"Where each side pulls apart — mail & auto-registration on one side; roll purges, ballot-collection bans, proof-of-citizenship on the other."},
  ],
  after:"The best way through is the <b>mechanics</b>, not the outcome fight — and that's where agreement already exists: photo ID (95% R / 71% D), paper-ballot backups (87 / 82), time to vote. Those are the rules people accept <i>in advance</i>, before they know who wins. The wedges, notably, aren't all one party's: Republicans balk at no-excuse mail voting and automatic registration; Democrats balk at roll purges, ballot-collection bans, and proof-of-citizenship. On the nuts and bolts, the fight is louder than the disagreement — and <b>honest elections</b> (rules that are what they claim to be, applied to everyone) are the way trust gets rebuilt. (Pew, 2025.)",
  subs:[
    {dim:"Run-the-election mechanics", actor:"the strong core", rows:[
      {pol:"Require photo ID to vote",act:"—",s:83,r:95,d:71,bar:"yes",status:"Not yet assessed",src:{l:"Pew 2025",h:"https://www.pewresearch.org/politics/2025/08/22/majority-of-americans-continue-to-back-expanded-early-voting-voting-by-mail-voter-id/"},bill:"—"},
      {pol:"Paper-ballot backups &amp; post-election audits",act:"—",s:84,r:87,d:82,bar:"yes",status:"Not yet assessed",src:{l:"Pew 2025",h:"https://www.pewresearch.org/politics/2025/08/22/majority-of-americans-continue-to-back-expanded-early-voting-voting-by-mail-voter-id/"},bill:"—"},
      {pol:"Early in-person voting (2+ weeks)",act:"—",s:80,r:71,d:89,bar:"yes",status:"Not yet assessed",src:{l:"Pew 2025",h:"https://www.pewresearch.org/politics/2025/08/22/majority-of-americans-continue-to-back-expanded-early-voting-voting-by-mail-voter-id/"},bill:"—"},
      {pol:"Make Election Day a federal holiday",act:"—",s:74,r:74,d:76,bar:"yes",status:"Not yet assessed",src:{l:"Pew 2025",h:"https://www.pewresearch.org/politics/2025/08/22/majority-of-americans-continue-to-back-expanded-early-voting-voting-by-mail-voter-id/"},bill:"—"},
      {pol:"Modernize the Electoral Count Act",act:"—",rdtext:"enacted — bipartisan",bar:"yes",status:"win",pill:"✓ Enacted",statusText:"Electoral Count Reform Act 2022 — bipartisan fix to the 1887 law (clarified the VP's ceremonial role, raised the objection threshold); enacted in the Dec 2022 year-end package",src:{l:"enacted 2022"},bill:"ECRA 2022"},
      {pol:"Independent redistricting commissions (end gerrymandering)",act:"—",s:81,r:81,d:83,bar:"yes",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2026",h:"https://publicconsultation.org/common-ground/the-national-common-ground/"},bill:"—"},
      {pol:"Proof of citizenship when registering to vote for the first time",act:"—",s:83,r:96,d:66,bar:"yes",status:"Single source (Gallup 2024) — Pew has not asked. The all-registrants, documents-required version (SAVE Act) does not clear: 59% overall, D 35% (YouGov, Mar 2026)",src:{l:"Gallup 2024",h:"https://news.gallup.com/poll/652523/americans-endorse-early-voting-voter-verification.aspx"},bill:"—",note:"D 66% — at the two-thirds line; included by decision."},
    ]},
    {dim:"Bipartisan majority — Congress could add", actor:"over half in both, under ⅔ on one side", rows:[
      {pol:"Restore voting rights after a felony sentence is served",act:"—",s:66,r:56,d:77,bar:"no",tier:"majority",status:"Not yet assessed",src:{l:"Pew 2025",h:"https://www.pewresearch.org/politics/2025/08/22/majority-of-americans-continue-to-back-expanded-early-voting-voting-by-mail-voter-id/"},bill:"—"},
    ]},
    {dim:"The access-vs-security wedge", actor:"where each side pulls apart — both directions", rows:[
      {pol:"No-excuse mail / absentee voting",act:"—",s:58,rdtext:"R 32 · D 83",bar:"no",status:"Wedge — R 32% (was 49% in 2020)",src:{l:"Pew 2025",h:"https://www.pewresearch.org/politics/2025/08/22/majority-of-americans-continue-to-back-expanded-early-voting-voting-by-mail-voter-id/"},bill:"—",below:true},
      {pol:"Automatic &amp; same-day voter registration",act:"—",s:59,rdtext:"R 42 · D 77",bar:"no",status:"Wedge — R under 50%",src:{l:"Pew 2025",h:"https://www.pewresearch.org/politics/2025/08/22/majority-of-americans-continue-to-back-expanded-early-voting-voting-by-mail-voter-id/"},bill:"—",below:true},
      {pol:"Remove inactive voters from the rolls (“purge”)",act:"—",s:43,rdtext:"R 63 · D 24",bar:"no",status:"Wedge — D 24% (fear of wrongful purges)",src:{l:"Pew 2025",h:"https://www.pewresearch.org/politics/2025/08/22/majority-of-americans-continue-to-back-expanded-early-voting-voting-by-mail-voter-id/"},bill:"—",below:true},
      {pol:"Ban ballot collection (“harvesting”)",act:"—",s:45,rdtext:"R 55 · D 37",bar:"no",status:"Wedge — D under 50%",src:{l:"Pew 2025",h:"https://www.pewresearch.org/politics/2025/08/22/majority-of-americans-continue-to-back-expanded-early-voting-voting-by-mail-voter-id/"},bill:"—",below:true},
    ]},
  ],
},
{
  name:ENV, idx:"Plank 9", color:"env",
  tag:"Clean air, protected land, disaster resilience, energy security — goals both parties share, even where causes and cures divide us.",
  chart:{href:"CommonGround_EnergyIntensity_v1.html",label:"The problem, measured: energy used per dollar of output",context:"The US uses about 70% more energy per dollar of output than Germany, and about twice Britain's."},
  chart2:{href:"CommonGround_CO2PerCapita_v1.html",label:"A second look: CO₂ per person",context:"US CO₂ per person is about 14.2 tonnes — near Australia and Canada, about twice Germany's — and down 31% since 2005. On air quality the US does better than most peers: fine-particle pollution is lower than in Germany, Britain or Japan."},
  lede:"The US uses about <b>70% more energy per dollar of economic output</b> than Germany, and twice as much as Britain (IEA, 2022); climate, distances and the economy's mix explain part of the gap. This plank protects four things Americans depend on and broadly agree are worth having: <b>the air we breathe, the lands and waters we pass on, our resilience to increasingly costly disasters, and our energy security.</b> The stakes are concrete: the Clean Air Act already prevents <b>~230,000 early deaths a year</b> (at benefits over 30× its cost); the outdoor-recreation economy runs <b>$1.2 trillion</b> and ~5 million jobs; billion-dollar disasters now cost <b>~$149B a year</b>, about double the long-run average; and the US has been a <b>net energy exporter since 2019.</b> You don't have to agree on climate science to share these goals — and in the national polling, every concrete energy-and-environment policy clears two-thirds of <i>both</i> parties. A second look at emissions: US CO₂ per person is about <b>14.2 tonnes</b> — near Australia and Canada, about twice Germany's and Japan's, and <b>down 31% since 2005</b>. And on air quality the US does better than most peers: fine-particle pollution is lower than in Germany, Britain or Japan.",
  dimcols:"two",
  dims:[
    {nm:"Clean air, land &amp; water", ds:"The stewardship bedrock — reduce air pollution, protect parks and public lands. Bipartisan for decades, and already producing wins."},
    {nm:"Cleaner energy &amp; lower emissions", ds:"Every concrete version of these policies clears two-thirds of both parties: efficiency and clean-energy credits, higher MPG, transition aid, an emissions goal. Only the “climate policy” slogan loses Republicans."},
  ],
  after:"<b>Agree on the goals; the fight is over causes and cures.</b> The wedge isn't whether clean air or public lands matter — it's the man-made-climate debate and the <i>mandate</i> cluster (a carbon tax, fossil-fuel bans, EV mandates). But the goal doesn't require settling the cause. And even the remedies clear when they're specific rather than sloganeering: a concrete goal of cutting emissions about <b>2% a year</b> draws <b>72% of Republicans</b>, while “prioritize renewables over fossil fuels” — the same aim as a slogan — draws just <b>28%</b>. One more sign of the pattern: Republicans underestimate their <i>own</i> party's support for clean-energy action by about 40 points.",
  subs:[
    {dim:"Clean air, land &amp; water", actor:"the stewardship bedrock", rows:[
      {pol:"Make reducing air pollution &amp; greenhouse gases a high priority",act:"—",s:86,r:79,d:94,bar:"yes",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2026",h:"https://publicconsultation.org/common-ground/the-national-common-ground/"},bill:"—"},
      {pol:"Protect national parks &amp; public lands",act:"—",s:88,r:88,d:93,bar:"yes",status:"Not yet assessed",src:{l:"More In Common, 2024",h:"https://moreincommonus.com/publication/americans-environmental-blind-spot/"},bill:"—",note:"Not asked in the PPC national survey, February 2026; corroborates the enacted GAOA win below."},
      {pol:"Fully fund parks &amp; conservation",act:"—",rdtext:"enacted — bipartisan",bar:"yes",status:"win",pill:"✓ Enacted",statusText:"Great American Outdoors Act 2020 — permanent $900M/yr Land &amp; Water Conservation Fund + $9.5B park maintenance; Senate 73–25, signed Aug 2020",src:{l:"enacted 2020"},bill:"GAOA 2020"},
    ]},
    {dim:"Climate action, described — not sloganized", actor:"every concrete policy clears both parties", rows:[
      {pol:"The US should lead in clean-energy development",act:"—",s:83,r:73,d:93,bar:"yes",status:"Not yet assessed",src:{l:"More In Common, 2024",h:"https://moreincommonus.com/publication/americans-environmental-blind-spot/"},bill:"—",note:"The framing that works: “lead in clean energy” = 73% R; “prioritize renewables” = 28% (same goal, opposite frame). This is the contrast in the chart above."},
      {pol:"Transition assistance for fossil-fuel workers",act:"—",s:85,r:82,d:89,bar:"yes",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2026",h:"https://publicconsultation.org/common-ground/the-national-common-ground/"},bill:"—"},
      {pol:"Tax credits for energy-efficiency of homes &amp; buildings",act:"—",s:84,r:79,d:91,bar:"yes",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2026",h:"https://publicconsultation.org/common-ground/the-national-common-ground/"},bill:"—"},
      {pol:"Commit, with other countries, to reduce greenhouse gases",act:"—",s:82,r:75,d:91,bar:"yes",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2026",h:"https://publicconsultation.org/common-ground/the-national-common-ground/"},bill:"—",note:"An international emissions commitment — often assumed to be a partisan flashpoint — clears three-quarters of Republicans when described as a policy."},
      {pol:"Require new cars &amp; trucks to get more miles per gallon",act:"—",s:80,r:75,d:86,bar:"yes",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2026",h:"https://publicconsultation.org/common-ground/the-national-common-ground/"},bill:"—"},
      {pol:"Adopt the goal of reducing US emissions by ~2% a year",act:"—",s:80,r:72,d:90,bar:"yes",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2026",h:"https://publicconsultation.org/common-ground/the-national-common-ground/"},bill:"—",note:"The headline of the deliberative gap: even an explicit emissions-reduction target clears two-thirds of Republicans (72%) once it's a concrete policy rather than the slogan “climate policy.”"},
      {pol:"Tax credits for carbon-free energy production",act:"—",s:77,r:71,d:86,bar:"yes",status:"Not yet assessed",src:{l:"Program for Public Consultation, 2026",h:"https://publicconsultation.org/common-ground/the-national-common-ground/"},bill:"—"},
      {pol:"Expand nuclear power",act:"—",s:59,r:69,d:52,bar:"no",tier:"majority",status:"Not yet assessed",src:{l:"Pew 2025",h:"https://www.pewresearch.org/short-reads/2025/10/16/support-for-expanding-nuclear-power-is-up-in-both-parties-since-2020/"},bill:"—",note:"The one energy item where Republicans lead Democrats — and the only sub-⅔ item in the plank. Not asked in the PPC national survey, February 2026."},
    ]},
    {dim:"Excluded — the wedge issues", actor:"everything coded as compulsion", rows:[
      {pol:"“Prioritize renewables over fossil fuels” (the slogan)",act:"—",s:57,rdtext:"R 28",bar:"no",status:"Same goal as every item above — but this framing loses Republicans",src:{l:"Pew 2026",h:"https://www.pewresearch.org/science/2026/04/03/americans-shifting-views-on-energy-issues/"},bill:"—",below:true},
      {pol:"Fossil-fuel phase-out · gas-car phase-out mandates",act:"—",rdtext:"R 84% opposed · D 54 favor (gas cars)",bar:"no",status:"Wedge — the “mandate” cluster. 34% favor ending new gas-car production by 2035 (2025); 31% favor phasing out fossil fuels entirely (2023)",src:{l:"Pew 2025",h:"https://www.pewresearch.org/science/2025/06/05/americans-interest-in-purchasing-electric-and-hybrid-vehicles/"},bill:"—",below:true},
    ]},
  ],
},
];

export const tierOf = (x: Row): string =>
  x.tier || (x.bar === "yes" ? "platform" : x.bar === "bord" ? "majority" : "excluded");

export const tierLabel: Record<string, string> = {
  platform: "In Platform",
  majority: "Majority",
  excluded: "Excluded",
  candidate: "Candidate",
};
export const tierPillClass: Record<string, string> = {
  platform: "pill plat",
  majority: "pill maj",
  excluded: "pill excl",
  candidate: "pill cand",
};
export const supColor = (t: string): string =>
  t === "platform" ? "var(--good)" : t === "majority" ? "var(--maj)" : "var(--muted)";

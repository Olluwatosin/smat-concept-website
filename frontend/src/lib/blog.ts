/**
 * Blog article content.
 *
 * Articles previously lived as objects inside blog/Client.tsx and rendered only
 * inside a modal, so none of the body text ever reached the HTML — Google could
 * see headlines and excerpts and nothing else. Each article now has its own
 * route at /blog/<slug>/, its own metadata and BlogPosting structured data.
 *
 * `body` is a small markdown subset rendered by components/Prose.tsx:
 *   ## heading, blank-line-separated paragraphs, "- " bullets, **bold**.
 */

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  /** ISO date the article first went live. */
  datePublished: string;
  /** ISO date of the most recent substantive edit. */
  dateModified: string;
  readTime: string;
  body: string;
};

export const ARTICLES: Article[] = [
  {
    slug: "iot-agriculture-nigeria",
    title: "How IoT Is Changing Agriculture in Nigeria",
    excerpt:
      "From soil moisture sensors to automated irrigation, connected hardware is moving Nigerian farms off guesswork and onto data. Here is what it actually involves, and what it costs.",
    category: "Smart Farming",
    author: "Salami Muhydeen.O",
    datePublished: "2025-03-10",
    dateModified: "2026-10-30",
    readTime: "8 min",
    body: `Most Nigerian farms still run on inherited intuition. When to irrigate, when to apply fertiliser, when to harvest — these decisions get made the way they were made thirty years ago, by walking the field and judging. That intuition is valuable and no sensor replaces it. But it is being asked to do a job it was never built for: managing input costs that have risen faster than crop prices, against rainfall patterns that no longer follow the calendar they used to.

Connected hardware changes the inputs to that judgement, not the judgement itself. That distinction matters, and it is where most "smart farming" pitches go wrong.

## What a sensor network actually is

Strip away the marketing and a farm IoT deployment is three things.

First, sensors in the ground. A soil probe measures moisture at root depth, plus temperature and often electrical conductivity, which correlates with nutrient availability. These are buried once and read continuously. A single probe covers a management zone — a hectare of uniform soil, not an entire farm.

Second, a way to get readings off the farm. This is the part that decides whether a deployment survives. Wi-Fi does not reach a field. Most Nigerian farm deployments run on LoRa, a low-power radio protocol that carries small packets several kilometres to a single gateway, which then uses a GSM modem to reach the internet. The sensors run on batteries for years because they transmit a few bytes every fifteen minutes rather than streaming.

Third, somewhere for the data to land and mean something. A dashboard showing a moisture curve is mildly interesting. A message saying "Zone 3 will cross the stress threshold in roughly 18 hours" is actionable. The gap between those two is where the engineering value sits.

## Where the money actually comes back

The honest answer is that it varies enormously by crop and by what you are currently doing wrong. The returns cluster in four places.

- **Water and pumping fuel.** If you irrigate on a fixed schedule, you are over-watering in some weeks and under-watering in others. Moisture-triggered irrigation cuts the over-watering, and with diesel pumping that shows up directly in fuel spend.
- **Fertiliser timing.** Applying before heavy rain means washing money into the water table. Even basic weather integration prevents the worst of this.
- **Crop loss from late detection.** Disease and water stress both have a window where intervention is cheap. Missing that window is expensive, and field walking catches problems late by definition.
- **Labour reallocation.** Someone currently drives out to check pumps and valves. That time becomes available.

What we tell clients during scoping is that the first season is mostly about establishing a baseline. You cannot prove a saving against a number you never measured. Deployments that are sold on a headline percentage and installed without baseline measurement tend to disappoint, because nobody can say what changed.

## The failure modes nobody mentions

Having installed these systems, the problems are rarely the sensors.

Power is the first. A gateway needs continuous power and a farm rarely has reliable grid. Solar with a battery sized for the harmattan season — when panel output drops and you most need the data — is not optional.

Connectivity is the second. GSM coverage maps are optimistic. We survey signal at the actual gateway location before committing to a design, because discovering the problem after installation means re-siting everything.

The third is ownership. A system nobody on the farm understands becomes a system nobody looks at. The handover matters more than the hardware. If the farm manager cannot interpret the dashboard and does not trust the alerts, the deployment quietly dies within a season regardless of how well it was built.

## Starting small is the right move

The pattern that works is a single management zone — one crop, one irrigation block, one gateway, three or four probes. Run it for a season alongside your existing practice. Compare. Expand into what the comparison justifies.

This is deliberately unglamorous. It is also the approach that produces deployments still running in year three, which is the only measure that matters.

## What this costs

A single-zone pilot — gateway, solar power, four soil probes, dashboard access and installation — sits in the low hundreds of thousands of naira. Expansion is substantially cheaper per zone because the gateway and the platform are already paid for; you are adding probes.

The larger variable is the farm's existing irrigation. If you already have electrically actuated valves, automation is a software exercise. If every valve is turned by hand, automated irrigation means retrofitting hardware, and that is where budgets move.

If you are weighing this up for a farm or a cooperative, the useful first conversation is about what decision you would make differently if you had the data. If there is no such decision, the sensors will not help. If there is, the scoping is straightforward.`,
  },
  {
    slug: "signs-you-need-task-management",
    title: "5 Signs Your Business Needs a Task Management System",
    excerpt:
      "Missed deadlines, duplicated work, and critical decisions buried in WhatsApp threads. If your operations feel like a daily fire drill, the problem is usually structural rather than personal.",
    category: "Task Management",
    author: "Salami Muhydeen.O",
    datePublished: "2025-02-18",
    dateModified: "2026-10-30",
    readTime: "6 min",
    body: `Nearly every Nigerian SME we work with runs operations through WhatsApp. This is not a criticism — it is free, everyone already has it, and it works remarkably well up to a certain size. The question is not whether WhatsApp is bad. It is whether you have outgrown it.

Here are the five signals that you have.

## 1. The same question gets asked more than once a week

"Did we send that invoice?" "Who was handling the Ikeja delivery?" "What did the client say about the deadline?"

Each of these questions is a search failure. The information exists — it was typed into a group chat three weeks ago — but a chat thread is a timeline, not a record. You cannot query it. So the cheapest way to find an answer becomes interrupting a colleague, which costs two people's attention instead of one.

When this happens occasionally it is normal. When it is the texture of a working day, your team is spending a meaningful share of its time re-deriving things it already knew.

## 2. Work gets done twice, or not at all

Two people independently chase the same supplier. A task everyone assumed someone else had picked up sits untouched for a week. Both failures come from the same root: ownership is implied rather than recorded.

In a group chat, assignment is a social act — someone says "can you handle this?" and someone else reacts with a thumbs up. There is no field that holds the answer, no view that lists what you personally owe, and no way for a manager to see unassigned work. The information is in the thread, distributed across everyone's memory of having read it.

## 3. Status updates consume real management time

If a significant part of your week is assembling a picture of what is happening by asking people what is happening, you are performing a query manually. A manager's job is deciding what to do about the status, not collecting it.

This one compounds badly with growth. At five people, asking everyone is fast. At twenty, it is most of a morning, and by the time you have finished the earliest answers are stale.

## 4. Nobody can reconstruct what happened

A client disputes what was agreed. A delivery went to the wrong address. A payment terms question comes up six months later.

Reconstructing the sequence means scrolling a chat thread, and if the relevant conversation happened in a direct message, or in a group that has since been archived, or on a phone belonging to someone who has left — it is gone. For businesses that handle anything regulated, verified, or contractual, this is not an inconvenience; it is an exposure.

## 5. Onboarding a new hire takes months

When process lives in people's heads and chat history, a new person learns by asking and by making mistakes. There is nothing to read. The institutional knowledge is real but it is not written down anywhere, which also means it leaves when the person does.

## What actually changes

A task system is not primarily about kanban boards. The things that change operations are more basic.

- **Every task has exactly one owner and one due date**, recorded rather than implied.
- **Status is a property you can filter**, so a manager reads it rather than collecting it.
- **History is attached to the work**, not scattered through a timeline, so "what happened with this" is one click.
- **New people can read the process** instead of absorbing it.

We built Veriflow for TheRecord Consults around exactly this problem — a verification workflow that had been managed manually moved onto a platform with real-time case tracking and operational analytics. The valuable part was not the interface. It was that leadership could finally see the state of every case at once rather than asking.

## When you should not do this

If you are three people in one room, do not buy software. Sit closer together.

The threshold is roughly when the team can no longer hold the full picture in one conversation — usually somewhere between eight and fifteen people, earlier if your work is case-based or compliance-sensitive, later if everyone does the same repetitive thing.

Below that line, a tool adds process overhead without removing coordination cost. Above it, the overhead you are already paying is larger than the tool, you just cannot see it because it is distributed across everyone's day.

## Off-the-shelf first

Try Trello, Notion or ClickUp before commissioning anything custom. For a large share of businesses one of these is sufficient and costs a fraction of a build.

Custom becomes the right answer when your workflow has real domain logic — regulated steps, approval chains, SLA clocks, audit requirements, or integration with systems you already run. That is when generic tools start requiring workarounds, and the workarounds become the new WhatsApp.`,
  },
  {
    slug: "smart-home-budget-lagos",
    title: "Setting Up a Smart Home on a Budget in Nigeria",
    excerpt:
      "Home automation is usually sold as a luxury. It does not have to be. Here is what to install first, what to skip, and what the Nigerian power situation means for your plans.",
    category: "Home Automation",
    author: "Salami Muhydeen.O",
    datePublished: "2025-02-04",
    dateModified: "2026-10-30",
    readTime: "7 min",
    body: `Smart home marketing shows you a phone dimming lights in a penthouse. That image is doing nobody any favours, because it frames automation as decoration — and decoration is the first thing cut from a budget.

The useful framing is different. In a Nigerian home, automation earns its place by solving three specific problems: knowing what is happening when you are not there, not wasting power you paid dearly for, and not having to be physically present to control things. Everything else is genuinely optional.

## Start with the camera, not the lights

If you are spending money once, spend it on surveillance. It is the only category where the thing you are buying is peace of mind rather than convenience, and it is the one clients consistently say they would buy again.

A worthwhile baseline for a typical home or small business is four cameras, a recorder with enough storage for about two weeks of footage, and remote viewing from a phone. Four positions, chosen properly, cover most of what matters: the gate, the main entrance, the compound, and whichever side of the building is least overlooked.

Two things separate an installation that lasts from one that does not, and neither is the camera brand.

The first is cabling. Cameras should be powered over the same cable that carries their data, run inside conduit, terminated properly. Installations that run flex along a wall and tap into the nearest socket fail within a year and look like what they are.

The second is where the recorder lives. If the recorder sits in the open, anyone who gets in takes the evidence with them. It belongs somewhere unobvious and locked.

## Then solve power, because everything else depends on it

There is a specific frustration in automating a home where the power is unreliable: your smart switches do nothing when there is no supply, and your cameras stop recording precisely when you would most want them to.

So before layering automation on top, the camera system and its network gear need to ride through an outage. A small inverter-and-battery setup dedicated to the recorder, the router and the cameras is modest and transforms the system's usefulness. A camera that stops when the power does is a camera that works only when you did not need it.

Once that is in place, energy monitoring starts to pay. Knowing which circuits consume what, and getting a notification when your battery bank drops below a threshold, changes behaviour. Most households are surprised by at least one appliance.

## Smart switches, selectively

Here is where restraint saves money. Do not retrofit every switch in the house.

Automate the ones with an actual job:

- **Security lighting** — outside lights on a schedule or at dusk, which matters whether or not you are home.
- **The pump** — being able to see and control the borehole pump remotely prevents both dry running and overflow.
- **The gate** — remote access for deliveries and visitors, reliably the most-used automation in houses we fit.
- **Anything frequently left on** — a water heater or AC in a room nobody is using.

A bedroom lamp is a lamp. Automating it costs money and buys a party trick.

## What to be careful about

**Cloud dependence.** Devices that require a manufacturer's cloud to function stop working when that company changes its business model or when your internet drops. Prefer equipment that can be controlled on the local network, with remote access as an addition rather than a requirement.

**Mixed ecosystems.** Buying devices from four different brands because each was cheapest means four apps and nothing that talks to each other. Pick one ecosystem and stay inside it, even where an individual item costs slightly more.

**Default passwords.** An internet-exposed camera with factory credentials is a camera anyone can watch. This is not hypothetical — public search engines index them. Change credentials at installation and put cameras on a separate network segment from your personal devices where the router supports it.

## A sensible order of spending

1. CCTV with proper cabling and a hidden recorder
2. Backup power for the camera system, router and recorder
3. Gate automation and security lighting
4. Pump control and energy monitoring
5. Everything else, once the first four have proven useful

Each stage works on its own. You can stop at any point and still have bought something that functions, which is the opposite of the all-or-nothing packages typically quoted.

## On installers

The hardware market is competitive and prices are broadly similar. The difference between a good installation and a bad one is entirely workmanship: cable runs, mounting, weatherproofing at the entry points, labelling, and whether anyone shows you how to use the system before leaving.

Ask to see finished work. Ask what happens if a camera fails in month four. Ask whether the recorder is accessible for you to retrieve footage yourself. The answers tell you more than any spec sheet.`,
  },
  {
    slug: "document-digitalization-roi",
    title: "Document Digitalization: What It Actually Returns",
    excerpt:
      "Paper costs more than paper. The real expense is search time, duplication, and the records you cannot produce when you need them. A practical look at when scanning pays for itself.",
    category: "Business",
    author: "Salami Muhydeen.O",
    datePublished: "2025-01-21",
    dateModified: "2026-10-30",
    readTime: "7 min",
    body: `The cost of a paper-based office is almost never the paper. It is the time spent looking for things, the work redone because the original could not be found, and the occasional document that cannot be produced at all when a regulator, a client or a court asks for it.

Those costs are invisible in a way that a scanner quote is not, which is why the decision usually gets deferred.

## Where the cost actually sits

**Search time.** Every retrieval from a physical archive is a walk, a search and a refile. Individually trivial, collectively substantial — and it scales with the age of the archive, because the older a document is, the deeper it is buried.

**Single-copy risk.** A paper record exists once. Fire, flood, damp, insects and simple misfiling all destroy it permanently. In parts of the country where storage conditions are difficult, this is not a tail risk.

**Concurrency.** Two people cannot read the same file at once. One waits. In an approval chain, the file physically travels, and while it is travelling nobody knows where it is.

**Audit exposure.** The cost of being unable to produce a record is not the record. It is whatever the inability costs you — a disputed invoice, a failed compliance check, a contract you cannot enforce because the signed copy is gone.

## What digitalization actually means

There are three levels and they differ enormously in both cost and value.

**Level one: scanning.** Documents become image files. This solves the fire risk and nothing else, because an image of a page is not searchable. Many "digitalization" projects stop here and then disappoint, because the archive is now a folder of thousands of files named by scanner date.

**Level two: scanning with OCR and indexing.** Text is extracted so documents become full-text searchable, and each document is tagged with the fields that matter — client, date, type, reference number. This is the level where retrieval time collapses from minutes to seconds, and it is where the return lives.

**Level three: workflow.** Documents enter a system that routes them for approval, tracks status, and enforces retention. This is a larger project and only worth it where the documents are part of an ongoing process rather than an archive.

Most organisations need level two for their back catalogue and level three only for the categories still actively flowing.

## Deciding what not to scan

The instinct is to digitise everything. This is usually wrong, and it is the single biggest cost driver in these projects.

Sort the archive into three piles first.

- **Active** — referenced in the last two years, or legally required to be retrievable. Scan at level two.
- **Dormant but required** — must be kept, rarely consulted. Box, label, index at box level. Scan on demand.
- **Past retention** — no longer required. Dispose of it properly.

Organisations that skip the sort routinely pay to scan material they were entitled to destroy. The sort is tedious and it is where the savings are.

## What it costs and what to expect

Pricing is per page, and the variables are condition and handling. Loose A4 in good condition is cheap and fast. Bound volumes, fragile originals, oversized drawings, documents that must stay on site for confidentiality — each of these raises the rate.

The honest guidance we give is to run a pilot. Take one representative box, process it end to end, and measure what comes back. That gives you a real per-page figure for your actual documents rather than a quote based on an idealised sample, and it surfaces the problems — unreadable handwriting, missing pages, inconsistent formats — while they are cheap to solve.

## The part that gets underestimated

OCR accuracy on clean typed text is very good. On faded carbon copies, handwritten annotations, stamps across text, and documents photocopied repeatedly over decades, it is not.

A project that assumes uniform accuracy will produce an archive that is searchable for the easy documents and silently unsearchable for the hard ones — which are often the oldest and most important. Plan for a verification pass on anything critical, and be explicit with whoever does the work about what accuracy is being promised and how it is measured.

## When to do nothing

If your archive is small, static, and nobody has needed a document from it in two years, scanning it is a cost with no return. Store it properly and move on.

The case for digitalization is strongest where documents are consulted regularly, where more than one person needs the same record, where retrieval currently interrupts someone's day, or where you have a concrete obligation to produce records on demand. Where none of those are true, the paper is fine.`,
  },
];

export const getArticle = (slug: string) =>
  ARTICLES.find((a) => a.slug === slug);

export const articleHref = (slug: string) => `/blog/${slug}/`;

/** Newest first, for listing pages. */
export const sortedArticles = () =>
  [...ARTICLES].sort(
    (a, b) => +new Date(b.datePublished) - +new Date(a.datePublished)
  );

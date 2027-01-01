// Reference keys are used beside the relevant examples and in the reading list.
const sources = {
  "loops": [
    "Girls Who Code",
    "How College Loops meet",
    "https://girlswhocode.com/college-loops"
  ],
  "report": [
    "Girls Who Code",
    "2024 annual report",
    "https://girlswhocode.com/2024report/"
  ],
  "field": [
    "GitHub",
    "The making of GitHub Field Day",
    "https://github.blog/news-insights/the-library/life-as-a-github-intern-the-making-of-github-field-day/"
  ],
  "experts": [
    "GitHub Education",
    "Campus Experts in the MLH Fellowship",
    "https://github.blog/developer-skills/github-education/meet-the-github-campus-experts-selected-for-the-fall-2022-mlh-fellowship-cohort-powered-by-github/"
  ],
  "stanley": [
    "Stanley College ACM-W",
    "Joint hackathon with BITS Hyderabad",
    "https://scetw.acm.org/stanley-and-bits-hyderabad-joint-hackathon/"
  ],
  "cummins": [
    "ACM-W CCEW",
    "Scriptium Ignitus and other chapter events",
    "https://ccew.acm.org/?page_id=265"
  ],
  "solution": [
    "Google Developers",
    "2024 Solution Challenge finalists",
    "https://developers.googleblog.com/en/5-years-of-innovation-student-developers-solving-real-world-problems-using-google-tech/"
  ],
  "fem": [
    "Google Developers",
    "2023 Solution Challenge finalists",
    "https://developers.googleblog.com/en/meet-the-students-using-google-technologies-to-address-the-uns-sustainability-goals-around-the-globe/"
  ],
  "interview": [
    "GOV.UK Service Manual",
    "Planning interviews with users",
    "https://www.gov.uk/service-manual/user-research/using-in-depth-interviews"
  ],
  "ls": [
    "Liberating Structures",
    "1-2-4-All facilitation method",
    "https://www.liberatingstructures.com/1-2-4-all"
  ],
  "access": [
    "W3C Web Accessibility Initiative",
    "Making events accessible",
    "https://www.w3.org/WAI/teach-advocate/accessible-presentations/"
  ],
  "image": [
    "W3C Web Accessibility Initiative",
    "Choosing text alternatives for images",
    "https://www.w3.org/WAI/tutorials/images/decision-tree/"
  ],
  "feedback": [
    "The Carpentries",
    "Building skill with feedback",
    "https://carpentries.github.io/instructor-training/instructor/06-feedback.html"
  ],
  "open": [
    "Open Source Guides",
    "How to contribute to open source",
    "https://opensource.guide/how-to-contribute/"
  ],
  "hello": [
    "GitHub Docs",
    "Hello World tutorial",
    "https://docs.github.com/en/get-started/start-your-journey/hello-world"
  ],
  "berkeley": [
    "UC Berkeley Career Engagement",
    "Informational interviews",
    "https://www.career.berkeley.edu/start-exploring/informational-interviews/"
  ],
  "questions": [
    "UC Berkeley Career Engagement",
    "Career conversation prompts",
    "https://www.career.berkeley.edu/start-exploring/informational-interviews/questions/"
  ],
  "gsoc": [
    "Google Summer of Code",
    "Contributor eligibility",
    "https://summerofcode.withgoogle.com/get-started"
  ],
  "outreachy": [
    "Outreachy",
    "Applicant guide",
    "https://www.outreachy.org/docs/applicant/"
  ]
}

// See README for the handbook syntax. Keep public topic and section IDs stable.
const handbook = `
@@welcome|Welcome|home|Getting started
@@program|Program overview|book
Help a woman at your college take one step in tech that would be harder to take alone. That could mean meeting a teammate, getting feedback on a project or finally understanding an application form.
#role|What you own as a campus lead
Start with a conversation. Ask what someone tried, find the smallest useful way to help and check back a week later. Bring the lesson to your peer circle so another campus can use it.
- <b>On campus</b> · Invite students across courses and years, make introductions with permission and choose a time people can actually attend.
- <b>Across GLT</b> · Offer a skill you can share, ask another lead to review your work and credit the people who helped.
- <b>For yourself</b> · Pick one skill to practise. “By June, I want to be able to host a discussion where a first-year can ask a question without turning on her camera” is specific enough to practise.
#fit|Who can lead?
The proposed cohort welcomes women currently in college, across years, courses and branches. You can lead without a technical degree, previous event experience, an existing club or a large network. Use a language your peers are comfortable with.
If you share a college with another lead, divide duties by preference and swap once. One might invite participants while the other runs the activity. Each should know the next date and who will follow up.
#rhythm|What a month can look like
This is a proposed volunteer commitment of <b>2–4 hours in a typical month</b>. Count planning and messages as work. Use the [exam plan](#flexibility) in a busy month.
|When|One possible month|Time
|Week 1|Read the cohort recap or attend the group call|45 min
|Week 2|Check a need with two students and draft an invite|25 min
|Week 3|Prepare for 15 minutes and run a 30-minute clinic|45 min
|Week 4|Follow up, share notes and ask a peer for feedback|25 min
That adds up to 2 hours 20 minutes. If a larger workshop needs another two hours, recruit a co-host, shrink the activity or move it to next month.
#authority|What you can decide
Choose a small activity, ask classmates what would help, test an existing resource or join another lead’s project. Follow college rules for the space, channel and name you use. A GLT role does not automatically grant official campus club status.
Ask your GLT coordinator for written approval before promising a partnership, using another organisation’s logo, accepting money, issuing a certificate or announcing a formal GLT event. Use the [permission request](#templates/permission) to make the scope clear. You should never need to spend your own money.
#pilot|What GLT still needs to confirm
The founding cohort is a draft. A possible pilot is 30 leads in five peer circles of six, provided each circle has a named GLT contact. Selection could use a short written or voice response describing a real barrier, a practical first action and a way to include quieter students.
GLT should confirm eligibility, dates, time expectations, recognition, the coordinator and two reporting routes before onboarding. Use your official onboarding message for confirmed arrangements. This handbook does not collect applications or reports.
@@first-week|Your first week|check
Give yourself one week to get oriented. Finish with a small plan you can explain in two sentences. If you only have ten minutes today, send the introduction below.
#setup|Days 1–2 · Find your people
!0|Read the role boundaries and save the two GLT reporting contacts from onboarding.
If either route is missing, request it privately from the GLT organiser. Find out where circle messages go, where to get missed session notes and who covers a task when you are away.
!1|Introduce yourself to your circle and share your availability.
>Hi, I’m [name] from [college and course]. I’m good at [something you can help with]. I want to get better at [skill]. I’m available [time in IST] and would love a partner for [small idea]. Who would like to try it with me?
A useful reply to another lead is a specific offer. Try “I can read your invitation on Tuesday from a first-year’s perspective. Would that help?”
#listen|Days 3–4 · Speak to three students
!2|Ask three students what they find difficult about exploring tech.
Try one classmate, one student outside your branch and one person who has never joined a club. Ask permission for a short conversation. You can use [these questions](#listening/questions) by text. Write down the common obstacle without personal details.
#plan|Days 5–6 · Pick a small win
!3|Choose one need and a contribution that fits your available time.
Example · Two classmates saved hackathon links but didn’t know anyone to join. An hour-long talk on hackathons would leave that problem unsolved. Try a [20-minute teammate introduction](#activities/match) and see whether a pair meets again.
>Students who [situation] want to [goal] but [obstacle]. This week I’ll try [action] with [group]. I’ll know whether it helped by asking [follow-up question] on [day].
#share|Day 7 · Check your plan
!4|Tell your circle what you plan to try and ask one peer for feedback.
Ask “Could a first-year with only a phone join this? What might stop her?” Fix one obstacle. Set the date for your follow-up now. The [six-month roadmap](#roadmap) shows where to take the idea next.
@@roadmap|6-month roadmap|map|Your six months
Use the months as a suggested sequence. Each one has a skill to practise, something to leave behind and a smaller version for a busy week. The running example follows Riya, a fictional B.Com lead helping students find project partners.
#month-1|01 · Find your footing
<b>Practise making a clear invitation.</b> Complete [your first week](#first-week). Agree on a circle channel, a response window and a backup. Introduce two interests you can help with and one you want to learn.
Riya knows spreadsheets and wants to learn facilitation. She asks a BCA lead to look over a short interest poll. Her first draft asks “Who wants to participate?” Her second gives three choices students can answer without committing to an event.
<b>Keep</b> your introduction and one learning goal. <b>Busy week</b> · Send a voice note with a text summary.
#month-2|02 · Learn what gets in the way
<b>Practise listening.</b> Have three short conversations, use the [campus listening sheet](#listening/synthesis) and share your interpretation with one participant. Ask what you’ve misunderstood.
Riya hears “I don’t code” twice. A follow-up reveals students thought a hackathon team only wanted developers. The first experiment will show what a writer, designer or researcher can contribute.
<b>Keep</b> one problem statement and one assumption to test. <b>Busy week</b> · Ask one classmate about her last attempt by text.
#month-3|03 · Try something small
<b>Practise hosting.</b> Pick a [timed activity](#activities). Invite a few students and prepare one example answer. Ask a participant to repeat the next step in her own words before you finish.
Riya hosts a lunchtime matching session. Four students agree to connect. A week later only one pair has met. The other pair could never find a common evening.
<b>Keep</b> the plan, the result and one change. <b>Busy week</b> · Test two private introductions with mutual consent.
#month-4|04 · Work across colleges
<b>Practise delegation.</b> Find a partner in your circle. Write a [joint brief](#collaboration/brief) with an owner and deadline for each task. Test each other’s materials on a phone before sharing them.
Riya’s partner writes three sample project roles. Riya tests the matching form at her college. They add the question “Which 20-minute slot could you actually attend?” before matching by skill.
<b>Keep</b> one shared resource with contributor credits. <b>Busy week</b> · Give another lead feedback on one confusing instruction.
#month-5|05 · Try a second version
<b>Practise learning from feedback.</b> Repeat the activity with one meaningful change. Use the same follow-up question. Invite someone who attended last time to help with a small part.
Three pairs try the revised format. Two meet, one does not reply. Riya reports the unanswered follow-up as unknown. With so few pairs she can describe what happened, but she cannot conclude the new question caused it.
<b>Keep</b> both versions and your reason for the change. <b>Busy week</b> · Ask a previous participant to test the revised prompt.
#month-6|06 · Share and hand over
<b>Practise telling the story.</b> Choose a three-minute showcase or written reflection. Include a setback and what you changed. Give another lead your materials and ask her to run the first step without you.
Riya passes along blank role cards, a sample agenda and an anonymised example. Her successor spots a missing time zone and fixes it. The matching list stays private.
<b>Keep</b> a [handover note](#handover/pack) and a [portfolio entry](#handover/portfolio). <b>Busy week</b> · Record three short lessons in writing.

@@listening|Understand your campus|search
Before you book a room, find out what a student was trying to do the last time she got stuck. Three conversations can suggest a first experiment. They cannot tell you what everyone on campus wants.
#invite|Ask for five minutes
>Hi! I’m trying to understand what makes it hard to get started with tech activities here. May I ask about one recent experience? Five minutes by text is fine. You can skip anything. I’ll only share common themes with the lead circle.
Ask through a channel where invitations are welcome. Look beyond your classmates. A commuter, hostel resident, student from a different medium of instruction and someone preparing for placements may have very different constraints.
#questions|Four questions that get useful answers
|Ask|What to listen for
|What was the last tech activity you wanted to try?|A specific task, event or opportunity
|What happened when you tried?|The moment something became difficult
|What did you do next?|An existing workaround or a person who helped
|What would have made that one step easier?|A small, testable change
If the answer is “I need guidance”, try “What were you looking at when you felt stuck?” Pause. Offer to switch languages or let her answer later. Skip names, roll numbers, recordings and requests for private screenshots.
@interview|The GOV.UK interview guide recommends preparing starter questions, testing them with a colleague and planning follow-ups. Try asking a circle buddy to answer your first question before you send it.
#synthesis|Turn notes into a decision
|What you heard · illustrative|Possible obstacle|Small test
|“I saved the post but couldn’t tell if B.Sc. counts.”|Eligibility is buried|Rewrite one listing in plain language
|“I leave at four for the bus.”|Travel time|Try a lunch slot or text thread
|“I didn’t know anyone in the room.”|Arriving alone|Offer an opt-in buddy before the session
|“The demo assumes a laptop.”|Device access|Share a paper exercise and phone-readable notes
Send a short summary back to a willing participant. “I heard timing was the hard part. Would a lunch slot help, or did I miss something?” If she says the actual problem is finding a quiet room, change your plan.
#choose|Choose between competing requests
Prefer an action you can test this fortnight using people and tools you already have. If requests tie, choose the one that helps someone currently excluded. Put the other request in your circle notes with a review date. When something needs money, sensitive information or a formal agreement, [check your role](#program/authority) first.
@@paths|Contribution paths|compass
Start with a task you enjoy. Every path includes a short contribution, a fuller version and a way to learn whether it was useful. You can switch paths or split an activity with a friend.
#connect|Community and belonging
<b>15 minutes</b> · Ask two newcomers separately whether they want a study introduction. Confirm a time and preferred contact method with each before connecting them.
<b>45 minutes</b> · Run [study matching](#activities/match) and offer a group option for an odd number. Ask a week later whether people were able to meet. A quiet host can do the entire introduction by text.
#teach|Learning and mentorship
<b>15 minutes</b> · Explain a term you wish someone had explained to you. “A repository is a project folder with a history of changes” is enough to start. Ask what word still feels unfamiliar.
<b>45 minutes</b> · Run a [first pull request practice](#activities/github). Ask one learner to describe where she can review changes before accepting them. If you’re new to the tool too, pair with someone who has tried it once.
#host|Events and facilitation
<b>15 minutes</b> · Collect questions for another host. Combine repeats and place one beginner question first. Offer a written question route during the event.
<b>60 minutes</b> · Co-host the [beginner session](#events/agenda) once the plan is ready. Notice whether the written questions changed what you discussed. Ask which instruction to make clearer.
#write|Content and storytelling
<b>15 minutes</b> · Turn a poster into a text invitation with the activity, language, cost, time zone and next step. Have a friend find the joining instructions in ten seconds.
<b>45 minutes</b> · Host a [tech writing lab](#activities/writing). Invite a non-specialist to test the result. Save the version with their edits and ask how they want to be credited.
@cummins|The Cummins College ACM-W chapter describes Scriptium Ignitus as open to writers across disciplines and experience levels. A GLT version can pair a beginner reader with a writer to improve one explanation.
#opportunities|Opportunities and partnerships
<b>20 minutes</b> · Check a single listing against its organiser’s page. Send the [opportunity card](#opportunities/card) with any unknowns visible. If the original cannot be found, hold the post.
<b>60 minutes</b> · Invite a club to try an application clinic together after securing permission. Let each student work privately. Ask whether she can now decide whether to apply and identify her next step.
#build|Projects and teamwork
<b>15 minutes</b> · Write down three ways to help a project without coding. For a library map, someone can verify opening hours, draw a route or ask a first-year to test the instructions.
<b>60 minutes</b> · Run a [project exchange](#activities/exchange) and check the first draft a week later. Count the teams that made something small enough for a peer to try.
@open|Open Source Guides gives examples of design, writing and organising work. Read a project’s contribution instructions first and choose a change the maintainers want.
@@circles|Peer circles|users
Your peer circle is a small group of GLT leads from different campuses. A campus activity is for students at your college. Use the circle to rehearse, ask for help and find a co-host.
#agreement|Set an agreement in your first chat
Aim for five to eight leads. Choose a language or bilingual format, one place for notes and a contact for urgent changes. Agree when to expect a reply during ordinary weeks. Silence outside that window is fine.
>We’ll post requests in [channel], give each other [time] to reply and keep decisions in [notes]. If you’re away, share a return date when possible. Ask before sharing a message outside this circle. This month [name] hosts and [name] takes notes.
#agenda|A 30-minute problem-solving circle
|Time|Host’s move
|0–5 min|Ask everyone to name one thing they can offer or need. Passing is fine.
|5–10 min|Choose one challenge. Let the lead explain what she already tried.
|10–15 min|Ask clarifying questions before offering advice.
|15–22 min|Write ideas quietly, then share one suggestion each.
|22–27 min|Let the person with the problem choose a test and a partner.
|27–30 min|Name the owner, next action and check-back date. Post a short recap.
Example · A lead says only two students responded. A peer asks when the invitation was posted. It went out during practical exams. They decide to ask the two respondents to choose a time instead of spending another evening on a poster.
#async|Run the same circle by text
<b>Monday</b> · Post one challenge with a deadline. <b>Wednesday</b> · Give each person space to respond with a question or offer. <b>Friday</b> · The owner closes the thread with a decision. Rotate responsibility so the same lead doesn’t have to chase replies.
>Could someone test my project invitation on a phone by Thursday evening? I need to know whether a student who has never coded can tell how to join. One confusing line is enough feedback.
@field|In GitHub’s Field Day accounts, student organisers used participant-led discussions to swap experiences across campuses. Let leads nominate the problem for your next circle instead of preparing another lecture.
#support|When a partner goes quiet
Send a private, low-pressure message first. Name the task and the latest point when it can change hands. If there is no response, tell the circle contact privately and use a smaller backup plan. Preserve credit for completed work.
>Hi [name], just checking in. I can take over [task] if your week is busy. If I haven’t heard by [time], I’ll use [backup] so the group knows what to expect. You’re welcome to rejoin later.
@@flexibility|Exams & breaks|calendar
You can adjust your role during exams, placements, travel or family commitments. Give collaborators the information they need to plan. Personal reasons can stay private.
#levels|Choose your availability
|Availability|What you might do|What to communicate
|Active|Choose a contribution and send a short update|What you own and when you’ll follow up
|Limited|Review one invite, check a source or write a recap in 10–20 minutes|One small task you can finish and your cutoff
|On a break|Transfer time-sensitive work and pause|Who accepted the handover and when to check back
#pause|Prepare for an exam block
List your open commitments. For each, decide whether to finish it, find a willing backup or postpone it. A handover is complete when someone has accepted it. If nobody can take the session, alert the coordinator and notify students before they travel.
>My practicals run until [date]. I’ll pause from [date]. [Name] has agreed to handle [task]. We still need someone for [task] by [date], otherwise I’ll postpone it. I’ll check back on [date].
For repeated missed check-ins, a coordinator can reach out privately and offer a reset. Avoid publishing inactivity lists or asking for medical or family details.
#return|Return without a backlog
Read the latest decision note. Ask a peer what changed. Choose one manageable next step and agree on a new date. If a long break affects the [proposed completion plan](#impact/completion), ask your coordinator about an equivalent contribution before taking on extra work.
Example · A lead misses the joint event during exams. She can still test the recap with beginners from her college, correct unclear instructions and send the improvements to the co-hosts.
@@activities|Activity playbook|bolt|Run an activity
Pick a session by the time you have with students. The timings cover the activity itself. Leave extra time for setup and follow-up. All eight formats can run without a paid venue or prizes.
%finder
#rewrite|10 min · Repair an invitation
<b>For two or more people · Text or in person.</b> Bring a sample announcement that says “Join our tech session tomorrow. Limited slots!” Ask a partner to find what they would do, what to bring, where to go and when.
<b>0–3</b> · Highlight missing details. <b>3–7</b> · Rewrite the message together. <b>7–10</b> · Have a new reader explain it back without help.
Example · “On Friday [date], 1–1.20 pm IST, bring your phone to [room]. We’ll practise reading one internship listing together in Hindi and English. Free for beginners. Reply privately for directions.”
<b>Follow up</b> · Ask whether the reader could join without another message. If you’re working alone, read the invite as a commuter checking her last bus.
#match|20 min · Find a teammate
<b>For 3–12 students · Phone friendly.</b> Bring a blank role card. Give everyone the option to listen, join a trio or request a private introduction. Explain how contact details will be handled.
>I'd like to work on [small idea]. I can offer [skill] and want to practise [skill]. I can meet [specific slot in IST]. I prefer [text, call or in person]. Please ask me before introducing us.
<b>0–4</b> · Model an answer. “I can interview library users and I’m free Tuesday at lunch.” <b>4–9</b> · Write cards. <b>9–15</b> · Match overlapping times first, then complementary skills. Check consent with both sides. <b>15–20</b> · Set the first meeting and a tiny deliverable.
<b>Follow up</b> · Ask privately in a week whether they met and want to continue. Offer another match without blame. Delete temporary matching notes when the introductions are done.
#clinic|30 min · Decode an opportunity
<b>For 2–10 students · Phone friendly.</b> Choose a [verified listing](#opportunities/check) and prepare a text copy of the key requirements with a link back. A practice example is fine if labelled.
<b>0–5</b> · Show how to find the original organiser. <b>5–12</b> · Find who can apply, costs, closing time and documents. <b>12–22</b> · Each student privately drafts two lines about something she has done. <b>22–27</b> · Invite volunteers to swap a redacted example. <b>27–30</b> · Set one reminder.
Example · Replace “I am passionate about technology” with “I wrote a Hindi guide to our college portal and watched two classmates try it. Their questions helped me fix the login instructions.” Use only your own experience.
<b>Follow up</b> · Ask which requirement remains unclear. If the listing changes, share a correction with the original audience. Never request passwords or proof of application.
#writing|35 min · Explain tech in two languages
<b>For pairs or trios · Phone friendly.</b> Choose one term students have heard but rarely use, such as “prototype”. Invite participants to use their preferred language. Keep the original English term so readers can find it later.
<b>0–5</b> · List confusing words. <b>5–15</b> · Write a one-sentence definition and a campus example. <b>15–23</b> · A partner explains it back in another language or simpler words. <b>23–30</b> · Revise anything that changed meaning. <b>30–35</b> · Decide what can be shared and how to credit contributors.
Example · “A prototype is an early version you can test. Before building a canteen ordering app, draw its three screens on paper and ask a friend to order tea.” A Hindi version might say “ऐप बनाने से पहले कागज़ पर तीन स्क्रीन बनाकर देखो कि कोई उनसे चाय ऑर्डर कर पाता है या नहीं।”
<b>Follow up</b> · Ask another student to give a different example. If she can, save both versions in your shared glossary.
@cummins|Scriptium Ignitus gave writers from different disciplines a way to explore technology. The bilingual exercise here is a GLT adaptation.
#exchange|45 min · Cross-campus project exchange
<b>For 4–16 students · Paper or online.</b> Ask each campus for one familiar problem. Examples include unclear lab directions and difficulty finding a quiet place to study. Bring a fallback problem if nobody submits one.
<b>0–5</b> · Explain the goal of one testable draft. <b>5–12</b> · Hear 30-second pitches. <b>12–20</b> · Invite designers, researchers, writers, testers and builders to choose roles. <b>20–35</b> · Sketch the first version. <b>35–42</b> · Let another team try it. <b>42–45</b> · Pick the next owner and date.
<b>Follow up</b> · Share only approved drafts. Check what changed after testing. If one team has no developer, use a paper map or clickable slide as a prototype.
@stanley|The Stanley College and BITS Hyderabad event started with problem statements and team formation and ended with project presentations. This shorter version replaces judging with a peer test.
#github|45 min · Your first pull request
<b>For pairs · Browser and keyboard helpful.</b> Practise in your own sample repository. A pull request lets a teammate review a proposed change. Prepare a short sample README with one confusing instruction. Use your own account and avoid real personal data.
<b>0–5</b> · Compare “before” and “after” text. <b>5–12</b> · Create a practice repository with a README. <b>12–20</b> · Make a branch called improve-directions and edit the instructions. <b>20–28</b> · Save the change with a short commit message and open a pull request. <b>28–38</b> · Review the changed lines together. <b>38–45</b> · If it looks right, merge the change into the main branch of your own practice repository and read the result.
<b>Without an account or laptop</b> · Copy the two versions into a note. One student proposes an edit, another reviews the difference and the original author decides what to accept. Avoid sending practice changes to unrelated public projects.
@hello|GitHub’s Hello World walks through the repository, branch, commit and review steps in a browser. Keep the tutorial open for students who want to repeat the exercise.
#portfolio|40 min · Portfolio feedback pairs
<b>For 2–12 students · Text or in person.</b> Each participant brings a redacted project description or uses the [sample entry](#handover/portfolio). A public portfolio is optional.
<b>0–5</b> · Agree on one question, such as “Can you tell which part I did?” <b>5–12</b> · Read silently. <b>12–22</b> · Trade one observation and one question each. <b>22–33</b> · Rewrite one sentence. <b>33–40</b> · Read it back to see whether the contribution is clearer.
Example · “I see that your team made a website. Which screen did you test and what changed after your test?” Avoid scoring people against one another.
<b>Follow up</b> · Let participants keep their own drafts. Ask whether the revised version helped them explain their work to a friend.
#thread|15 min of hosting · Three-day text challenge
<b>For any group · Asynchronous.</b> Spend five minutes a day in an approved channel. Announce that responses are optional. A text-only format works for commuters and students sharing devices.
<b>Day 1</b> · “What is one task you’ve been putting off because you don’t know the first step?” Offer a starter example. <b>Day 2</b> · Invite a peer to suggest one step the person could try in ten minutes. <b>Day 3</b> · Ask what they tried and where they got stuck. Close the thread with a short, anonymised recap.
<b>If nobody replies</b> · Model the entire sequence with a fictional example. Ask one classmate privately whether the question felt too personal or too broad. Avoid repeated reminders.
@@events|Plan your first event|calendar
Start with a sentence a participant could say on the way home. “I found a project partner and we know when to meet” gives you a clearer plan than “We’ll do a networking event.”
#brief|Write the one-page plan
>Working title — [plain-language activity]\nAudience and need — [who, what stopped them last time]\nBy the end, each person can — [one action]\nFormat, language and access — [room or link, phone option]\nDate, time, zone and duration — [details]\nHost, helper and backup — [names with consent]\nApproval and budget — [confirmed by whom, spend ₹0 unless authorised]\nIf the plan fails — [alternative]\nFollow-up — [one question, owner and date]
Example · “Find your first project teammate” is a 45-minute lunch session for six students who haven’t joined a team before. The host explains the roles. A helper offers private introductions. If a room falls through, use the text version. Next Friday the helper checks whether pairs met.
#before|Before you announce
!scope|Check the campus calendar, permission requirements, venue capacity, accessible route or online access and any GLT approval needed.
!brief|Agree on a host, a timekeeper or helper, and a smaller plan if you’re alone.
!invite|Send a text invitation with the date, time in IST, language, prerequisites, cost, joining step and a private way to request support.
!test|Check the link from a participant’s view or walk the route from the college gate. Test instructions on a phone.
!plan|Save an offline copy of the activity, a sample answer and a fallback if the speaker or Wi-Fi is unavailable.
For a class with limited bandwidth, send the exercise as plain text in advance. For a physical meeting, tell commuters when you will finish and end on time. Check the [invitation and reminder scripts](#templates/invite).
#agenda|A complete 60-minute beginner session
<b>Goal</b> · Each student can explain one project role and has an option to meet someone with a complementary skill. Bring paper or a shared text prompt. Pick one campus problem in advance.
|Minutes|What to do|What to say
|0–5|Welcome and explain participation options|“You can speak, type or pass. We’ll ask before making introductions.”
|5–12|Model a small project|“A first-year can’t find the lab. What could we test before building an app?”
|12–20|Think alone, then discuss in pairs|“Write one thing you could contribute, even if you’re learning.”
|20–32|Form small groups and pick roles|“Who could draw the route, check the words or try it for the first time?”
|32–44|Make a rough prototype|“Give a friend enough detail to find the room from the entrance.”
|44–52|Swap drafts for a peer test|“Where did you first hesitate? Circle that step.”
|52–57|Arrange voluntary follow-up|“Would you like an introduction? We’ll check with both people privately.”
|57–60|Collect feedback and finish|“What can you now do, and what still needs a hand?”
If you have 30 minutes, drop the project exercise and use [teammate matching](#activities/match) with a five-minute welcome and five-minute close.
#after|The first day and first week afterwards
!recap|Within a day, send a recap, the promised materials and one next step. Include people who opted in but missed the session.
!credit|Thank helpers by their preferred names and confirm permission before posting anyone’s work.
!follow|After a week, check whether the planned action happened. Record unanswered questions separately.
!review|Write what you would keep, what you would change and who owns the next step.
@feedback|The Carpentries uses short feedback cards during training. Try asking for one useful idea and one remaining question halfway through, while you still have time to change the session.
@@facilitation|Host inclusive sessions|users
Your job is to help people participate in a way that feels comfortable. Give them an example, a quiet moment to think and a way to respond without speaking in front of the room.
#access|Access check before you start
- <b>Invitation</b> · Put the activity, date, link and requirements in selectable text alongside any poster. Describe essential details in meaningful alternative text.
- <b>Room</b> · Check entrances, lifts, seating and audibility. Explain the accessible route. If a barrier cannot be fixed, offer a comparable way to participate.
- <b>Online</b> · Share materials in advance. Test captions where available, describe important visuals aloud, repeat spoken questions in text and avoid relying only on colour.
- <b>Language</b> · Explain acronyms on first use. Invite answers in familiar languages and ask a willing peer to summarise. Check the meaning with the original speaker.
- <b>Privacy</b> · Offer a camera-off route and separate permission for photos, recording, public quotes and tagging. Plan a no-recording session by default.
@access|The W3C checklist covers planning, speakers and participants across in-person, remote and hybrid events. Ask your co-host to check one barrier you may have missed.
@image|W3C’s image decision tree helps you decide whether an image conveys essential text, serves as a link or is decorative. A poster containing the only event date needs a readable text equivalent.
#opening|The first 60 seconds
>Welcome! Today we’ll practise [task]. I’ll show one example first. You can respond in chat, on paper or aloud. You can also pass. If I use a word you don’t know, ask me to pause. We’ll finish at [time]. For access help, please use [private route].
Avoid asking everyone to share a résumé or an achievement. Start with “What would make today useful?” and offer two example answers. If a student joins late, send a short note with the current exercise.
#quiet|A quiet room · Try 1-2-4-All
Choose one prompt. “What could help a first-year join her first project by Friday?” works because people can suggest an action. You need at least four participants for the full sequence.
|Time|How to run it
|1 min|Explain the question and the option to pass.
|1 min|Everyone thinks or writes privately.
|2 min|Pairs share ideas without ranking them.
|5 min|Two pairs combine. Keep distinct ideas and refine one.
|7 min|Hear one idea per group. Choose a next step and a volunteer.
For a text session, ask people to draft privately, then post together if comfortable. For three people, move from quiet writing to one round of optional sharing.
@ls|This 16-minute version follows the published 1-2-4-All sequence. The campus prompt and smaller-group options are suggested adaptations.
#intervene|Words for difficult moments
|Situation|A line to try
|One person dominates|“Thanks, I’ll pause us here so we can hear from someone who hasn’t spoken. Chat works too.”
|Someone dismisses a basic question|“Let’s give that question a full answer. What does the term mean in this example?”
|You don’t know the answer|“I’m unsure. I’ll check the original source and update the notes by Friday.”
|A demo fails|“We’ll use the sample output. Which step would you check first?”
|A comment targets someone|“That comment is out of bounds. We’re stopping this discussion.” Check privately with the person affected.
For harassment or a safety concern, move to the [community response guide](#conduct/respond). Avoid making the affected student explain in front of the group.
@@speakers|Speakers & mentors|book
A useful guest can be a senior who recently faced the same problem. Choose someone who can show a real decision or a piece of work and answer beginner questions.
#choose|Pick the right format
|Student need|Format|Ask the guest to bring
|Unsure what a role involves|20-minute career conversation|A typical task and one misconception
|Stuck on a portfolio|30-minute live review|A fictional or approved before-and-after example
|Curious about a skill|45-minute workshop|A small exercise, sample answer and offline fallback
If three people have different questions, a shared Q&A may be enough. If nobody has identified a question, [listen first](#listening).
#ask|Make a specific invitation
Get the required GLT or college go-ahead before you offer a formal engagement. Use a public professional channel or a warm introduction with permission. Say what you admired in the person’s work and ask for one defined contribution.
>Hi [name], I’m [name], a Girls Leading Tech campus lead at [college]. Our first-years are unsure how to explain a project they built as a team. Your [specific talk or project] gave me an idea. Would you be open to a 20-minute online conversation on [two dates and times in IST] showing one example and taking three questions? We expect [group size]. [State the agreed fee or volunteer terms.] No recording is planned. Happy to send the brief if this fits.
Allow a few working days. Send one polite follow-up if necessary, then release the slot. Keep the guest’s contact private. Announce their name only once they confirm the wording and timing.
#brief|Send a brief they can use
>Audience — [course mix, experience, language and devices]\nOutcome — [what students will practise]\nSchedule — [time zone, link, sound check and finish time]\nFormat — [segments and Q&A]\nAccess — [materials in advance, demo description, text option]\nAgreements — [fee or volunteer basis, recording, slides, public credit]\nHost — [name and contact for changes]
Ask how to pronounce their name and which title they prefer. Check if they need any accommodations. Agree on what you’ll do if the connection drops.
#questions|A 20-minute career conversation
<b>0–2 minutes</b> · Introduce the person in two sentences. <b>2–12</b> · Choose two questions and one follow-up. <b>12–18</b> · Invite student questions. <b>18–20</b> · Ask for one action students can take this week.
- “What did you actually do yesterday that a student might not expect from your role?”
- “Could you show a small example of a beginner project and explain what you would improve first?”
- “When your first application didn’t work, what did you change for the next one?”
- “What skill from outside computer science has helped you most? Where did you use it?”
- “If someone has a phone and two hours this week, how could she test whether she enjoys this work?”
@berkeley|UC Berkeley’s career centre frames informational interviews as short conversations for learning about a field. Keep the invitation focused on learning and follow up with thanks within a day or two.
@questions|Use Berkeley’s question bank to prepare a follow-up about career paths or daily responsibilities. Leave room for the guest to take the conversation somewhere unexpected.
#cancel|If a guest cancels
Tell participants quickly and offer the choice to leave. With consent to continue, spend five minutes collecting questions, ten pairing students to find one source and five choosing an unanswered question to send later. Avoid representing peer advice as the guest’s view.
After any session, [send a thank-you](#templates/thanks) with one concrete thing students tried. Ask separately before sharing materials or starting a longer mentoring relationship.
@@collaboration|Work across campuses|map
Two campuses can contribute different strengths. Agree first on something small that a student at either college can use within a week.
#brief|A seven-day collaboration brief
>We want [audience] to be able to [action] by [date]. Campus A owns [task]. Campus B owns [task]. We’ll exchange drafts in [place] by [time and zone]. We’ll test with [people] using [question]. If the schedule slips, we’ll deliver [smaller version]. Credits and sharing permissions — [details].
Example · One college has a design club and the other has beginners seeking internships. They agree to make a phone-friendly guide for reading internship posts. The first campus creates a simple layout. The second checks language, tests the page and flags missing context.
#week|A worked schedule for two leads
|When|Who owns it|What changes hands
|Day 1|Both leads|A one-sentence goal, scope, permissions and fallback
|Days 2–3|Lead A|A short draft with headings for eligibility, dates and next steps
|Day 4|Lead B|Two anonymous observations from people testing it on phones
|Day 5|Lead A|Revised copy with one confusing term defined
|Day 6|Both leads|A working read-only link, a plain-text alternative and approved credits
|Day 7|Lead B|One question for readers and a date for the next review
If a deadline slips, the agreed fallback might be a plain-text checklist. Where colleges have different event rules, keep permissions separate and share only materials both sides are cleared to use.
#projects|Three Indian student projects to learn from
These were Google Solution Challenge finalists. The exercises below use their design ideas at a smaller scale. They are practice activities, with no claims about real-world performance.
@solution|Saheli, from Dr B. R. Ambedkar National Institute of Technology, included offline access in its safety app. Borrow that constraint for a low-risk campus exercise. Give another college an offline orientation sheet and see whether a student can find the library without mobile data.
@solution|Spoon Share, from Deogiri Institute of Engineering and Management Studies, proposed connecting surplus food donors with recipients. Practise the matching idea with spare textbooks. Use fictional listings, then ask a peer to find a suitable book and flag any missing details.
@fem|VIT’s Femunity focused on an inclusive online space for women. Sketch a welcome screen for a new member. Ask a peer to point out how she would join a discussion, decline a message or get help.
#disagree|Resolve disagreements and credit fairly
If one lead wants a webinar and another wants a guide, ask what students must be able to do afterwards. Try the smallest version that serves that purpose. Record the decision and when you’ll revisit it. Escalate unresolved commitments to the coordinator before making promises.
>Drafted by [name], tested by [name or group], translated by [name], hosted by [name]. Shared with permission on [date]. For corrections, contact [approved route].
Offer unnamed credit. Each lead can describe her part in a joint activity, but count the shared outcome once when combining campus reports.
@@opportunities|Check opportunities|search
A lead can save classmates hours by checking one opportunity carefully. Before sharing an internship, scholarship, hackathon or fellowship, help a reader answer three questions. Can I apply? What will it cost me? What do I do first?
#check|Verify a listing before sharing
- <b>Trace it back.</b> Find the programme on the organiser’s own website. Compare the name, current edition and application link. A forwarded poster or job-board summary is a starting point.
- <b>Check the audience.</b> Look for country, age, course, graduation year, experience, work eligibility, team size and time commitment. Write “unclear” where the organiser is silent. Never infer that every branch qualifies.
- <b>Check the clock.</b> Confirm the date, year and time zone for each stage. Preserve the original deadline and add IST only after verifying the conversion. If only a date is listed, don’t assume midnight.
- <b>Check the cost.</b> Distinguish fees, deposits, travel, unpaid time, reimbursements and prizes. A prize pool is no guarantee of payment to an individual.
- <b>Check the next step.</b> Look for the official form, expected materials and an organiser contact. Avoid asking members to route personal documents through you.
- <b>Decide.</b> Share verified details with the date checked. Pause if the organiser is unclear, links conflict or someone requests a transfer to a personal account. Ask the official organiser to clarify before promoting it.
#examples|Two real pages to practise with
@gsoc|Try Google Summer of Code’s Get Started page. Find the contributor section separately from the organisation section. Compare the current eligibility rules with a hypothetical forwarded message saying “all college students qualify”. List the other conditions the message misses.
@outreachy|Open the Outreachy applicant guide. Find eligibility, time commitments, contribution instructions and the final application step. Have a partner explain which question a student should resolve before beginning a contribution.
These are reading exercises. Neither link means applications are open, any GLT member qualifies or GLT has a partnership. Check the current round before sharing.
#card|A reusable opportunity card
>[Opportunity] · [organiser] · Checked [date]\nWho can apply — [exact criteria and region]\nWork involved — [format, time, dates, team size]\nFees, support and travel — [confirmed terms or unknown]\nDeadline — [date, year, original time zone and verified IST]\nFirst step — [one action and documents]\nStill unclear — [questions and organiser contact]\nOfficial details — [source URL]
<b>Practice example · fictional</b> · A notice for a campus design challenge says “pairs only, open to first-years, registration free, submissions close 3 April at 17:00 UTC.” Your card can say “Pairs of first-years. Free registration. Submission closes 3 April at 10.30 pm IST.” The year, registration cutoff, branch restrictions and travel support are unknown. Ask before circulating it as an active opportunity.
#correct|If you shared incorrect information
Go back to every channel that received the original. Label the correction, explain what changed and link to the original organiser. Update the source post too where possible.
>Correction to my earlier post about [name]. I listed [old detail]. The organiser confirms [correct detail] at [link], checked [date]. If you planned around the earlier information, please review [specific step]. I’m sorry for the mix-up.
@@engagement|Keep members involved|users
People often need a clear invitation to come back. End each activity with a small next step someone can take alone and one they can take with a peer.
#first|Welcome someone who came alone
Before the meeting, explain exactly where to join and what the first five minutes will look like. At arrival, offer a choice. “Would you like to meet someone who’s also new, or would you prefer to settle in first?” Let her decide.
During the session, give a task with a short, visible finish. A newcomer can choose the clearest of two draft headlines, for example. Afterwards, mention the difference that choice made.
@loops|Girls Who Code’s College Loops uses recurring student-led meetings for peer support. Try ending your first session with the next date and a reason for returning, then ask newcomers what helped them come back.
#week|From first visit to a second meeting
|When|Action|Sample wording
|Before leaving|Offer one next step|“Would you like the blank project card or an introduction to someone practising the same skill?”
|Within a day|Send a short recap to those who opted in|“Here are the two sample cards. The next small task is to pick one role.”
|Day 3|Ask a concrete question in the group|“Which part was harder to write, your skill or your availability?”
|Day 7|Follow up once with permission|“Did you manage to meet? A yes, no or still planning is enough.”
|Next session|Show what changed|“You wanted a daytime slot, so we’re trying lunch today.”
Avoid chasing people who do not reply. Leave a clear route to return later. If the same people always speak, collect ideas by text before the next session.
#ownership|Invite someone to contribute for the first time
Offer a specific, optional task with a time limit and a named helper. “Could you read our invite and mark one confusing word by Thursday? It should take about five minutes.” Accept a no without asking for a reason.
If she enjoys it, offer a choice between co-hosting a five-minute welcome, testing a worksheet or choosing the next example. Before a bigger role, clarify time, authority and who can cover. Give credit in the way she prefers.
#chat|Keep a group chat useful
Pin a short welcome, channel purpose, current activity, help route and posting expectations. Check what information new members will expose before inviting them to a channel. Let people opt in independently. Avoid adding phone numbers to groups or publishing contact lists.
Try a single weekly digest. Start with a decision or deadline, add one useful resource and close with a request someone can answer in one line. If there is no update, skip it.
>GLT campus note · [week]\nThis week we’re trying [activity]. Join by [step].\nOne useful resource — [link and why it helps].\nOne small ask — [specific help and time].\nLast week’s change — [what we did with feedback].
@@troubleshooting|When plans change|compass
Start with the situation in front of you. Take one action that helps the people already involved. Then decide what, if anything, to try differently next time.
#turnout|Only two students showed up
Thank them for coming. Ask what they hoped to leave with. Offer a ten-minute coaching pair or the option to leave. If they stay, help each take one action and ask if they want a follow-up. Never use disappointment about turnout to pressure them to invite friends.
Afterwards, ask a willing non-attendee what made joining hard. Compare “I didn’t know what I would learn” with “The bus leaves at four”. The first calls for a clearer invitation and the second for a different time.
#silence|Nobody responded to the message
Look at the last line. Replace “Interested?” with a choice that can be answered in seconds. Check that the channel allows your post. Ask one peer to read it before sending a single revised invitation.
>Which would help this week? A · Review one project description. B · Find a partner to study with. C · Neither this week. A private reply is fine.
If there is still no interest, pause. Try [listening conversations](#listening) before planning another event.
#permission|The college declined the event
Ask what constraint applies and whether a different date, room or format can be considered. Acknowledge the decision and cancel public plans that depend on permission. Do not use the institution’s name, facilities or logo without approval.
Where permitted, you could contribute to another lead’s existing activity, test a worksheet or prepare a glossary independently. Tell participants exactly what has changed.
#tech|The meeting link or internet failed
Use a pre-agreed backup channel. Post one clear status update, a time to check back and a text version of the activity. Keep replacement links in the approved participant channel. If access cannot be restored, end the session and send a reschedule or asynchronous option.
>We’re having trouble with [tool]. Please use [approved backup] for the exercise. We’ll post a decision by [time IST]. If you need to leave, the recap will be in [place].
#conflict|Someone takes credit or misses a deadline
Start with the observable issue privately. “The recap lists the host but leaves out the two people who tested the guide. Could we add both names after checking permission?” Update the shared record. If it keeps happening, ask the coordinator to help.
For missed deadlines, use the [backup message](#circles/support). For harassment, threats or retaliation, go directly to [private reporting](#conduct/respond).
#partner|A partner wants member data or a paid promotion
Do not share lists, promise promotion or accept payments on behalf of GLT. Ask for the request in writing and send it to your coordinator through the agreed route. A member can choose to contact a verified organiser directly.
>Thanks for the proposal. I can’t share participant details or commit GLT to an agreement. Please send the activity outline, expected time, costs and what you are requesting. I’ll pass it to our coordinator for review.
#capacity|You feel overloaded
List what is due within seven days. Keep commitments that affect people travelling or waiting, or notify them of changes first. Transfer one task with consent and pause the rest. Use the [exam and break message](#flexibility/pause). You do not need to disclose why you are taking time off.
@@impact|Impact & recognition|award|Reflect and hand over
A small activity can be useful even when few people attend. Start by deciding what you hope a student can do afterwards. Collect only enough information to learn whether it happened.
#measure|Pick one follow-up question
|Activity|Immediate result|Ask after a week
|Study matching|Pairs accepted an introduction|Did you meet, reschedule or decide to stop?
|Opportunity clinic|Students identified a first step|Could you decide whether to apply? What was unclear?
|Project exchange|A team made a draft|Did another person try it? What changed?
|Writing lab|A guide was revised|Could a beginner use it without asking the author?
|Career conversation|Students chose a small experiment|What did you try and what did that tell you?
A student who learns she is ineligible before spending a weekend on a form has gained something useful. Leave space for that kind of answer.
#numbers|Report results without overstating them
<b>Worked example · fictional</b> · Twelve students registered, eight attended and six opted into a teammate introduction. Three pairs formed. At the check-in, two pairs said they had met. One pair did not respond.
- Report “Two of three pairs confirmed a meeting. One outcome is unknown.” Avoid treating silence as success or failure.
- Keep people, pairs and sessions separate. Eight attendees and three pairs are different measures. Don’t add them together.
- If two campuses hosted the same session, label it as a joint activity. Give both leads credit and count it once in the combined report.
- If someone attends twice, call it two visits unless you have an appropriate way to count unique attendees. Avoid collecting extra personal information for a statistic.
#checkin|A five-minute monthly check-in
>Availability next month — [active, limited or on a break]\nWhat students wanted — [one sentence]\nWhat I did and who helped — [specific roles]\nWhat happened — [numbers with context or a short anonymous example]\nWhat I still don’t know — [gap]\nWhat I’ll change — [one decision]\nHelp I need — [specific ask and date]
<b>Filled example</b> · “I’m on limited availability next month. Four students said project listings looked developer-only. A partner wrote three non-coding roles and I tested them with four readers. Three could name one role they’d try. I don’t know yet whether they joined a team. Could someone test a Hindi version by Friday?”
Use an agreed private submission route. Blank worksheets, a redacted agenda or a co-host’s confirmation can demonstrate work. Keep private chat screenshots, student lists and personal concerns out of reports.
#completion|Proposed completion and recognition
The founding proposal includes onboarding, three meaningful contributions across six months with at least one collaboration, and a final reflection plus one reusable resource. There is no proposed attendance or recruitment quota. GLT still needs to confirm these terms and the arrangements for longer breaks.
For example, a lead could test a bilingual invitation, co-host a project exchange and revise the worksheet after follow-up. A record of the problem, her part and what she learned makes each contribution easier to review.
A coordinator can ask a clarifying question and invite a revision where a record is incomplete. Suggested recognition includes a certificate, an optional showcase and a reference for work the team can personally verify. Wait for official confirmation before promising benefits.
@@handover|Showcase & handover|file
Leave behind something a new lead can run without a call with you. A one-page activity with a tested example can be more useful than a folder full of posters.
#showcase|Tell a three-minute story
|Time|What to cover|An example from the fictional matching project
|0–30 sec|The student problem|Students thought only programmers could join project teams.
|30–75 sec|Your contribution|I wrote role cards and co-hosted a lunch session.
|75–105 sec|What didn’t work|Two students matched by interest had no time in common.
|105–150 sec|What changed and what happened|We asked for a shared time first. In round two, two of three pairs confirmed a meeting.
|150–180 sec|What others can reuse|Take the blank cards, localise the time slots and ask again after a week.
In writing, use the same sequence in five short paragraphs. Name the limits of the example and give collaborators the credit they agreed to.
#portfolio|Write a portfolio entry
Start with your own action, name what you made, describe the result and state what the team did together. Link only to approved public work. A design file, translated guide or facilitation plan can show leadership.
<b>Before</b> · “Organised multiple events and improved engagement.”
<b>After · fictional</b> · “Co-hosted a project-matching session for eight students. I designed role cards for participants from different courses and followed up with three pairs. Two confirmed meeting within a week. I added a shared-time question for the next session.”
Use your own numbers and evidence. If your follow-up is incomplete, describe the draft and what you would measure next.
#pack|Prepare a handover pack
!overview|Write a short note covering the audience, campus constraints, useful time slots and what students asked for.
!materials|Add blank templates, editable materials you can share, a sample agenda and a text-only version.
!pending|List unfinished commitments, next owner, confirmed dates and permissions that need renewing.
!privacy|Remove personal data and private feedback. Ask before sharing any contact or identifiable story.
!permissions|Ask the coordinator to transfer approved folder access and remove obsolete access. Never pass along passwords.
!trial|Have a new lead try one task from the instructions. Fix the first point where she gets stuck.
>Start here — [link to approved materials]\nStudents found [activity] useful because [reason].\nThe one thing to change is [lesson].\nNext deadline — [owner, date and action].\nAsk [role] before reusing [item].\nLast reviewed — [date].
If there is no successor yet, hand the pack to the coordinator and document which commitments are paused. A successor’s participation needs her own agreement.
@@conduct|Community guidelines|shield|Help and resources
Aim for a space where beginners can ask questions, people can decline invitations and everyone can get help privately. Keep this page available when you host.
#before|Before you host
Get the name and private contact route for the GLT coordinator and a separate person for concerns involving that coordinator. Ask who receives reports and when to expect a response. Save these privately. This draft has no verified reporting contacts and this website does not receive reports.
Explain how to reach the host privately and where to report a concern. Make clear that harassment, discriminatory remarks, unwanted messages, pressure to recruit and retaliation are unacceptable.
>Everyone can speak, type or pass. Please ask before contacting someone privately, sharing their work or taking a photo. If something feels wrong, message [private route]. If that person is involved, contact [alternate route].
#privacy|Photos, group chats and personal data
Ask separately before recording, publishing a photo, sharing a quote, listing a name or tagging a profile. Explain where the material will appear. Attendance alone does not establish consent. If permissions are unclear, share a text recap without names.
>We’d like to share [specific image or words] on [channel] for [purpose]. Would you like to be included? You can choose [named, unnamed or left out]. Joining the activity is independent of this choice.
Check whether a chat reveals phone numbers. Give people a choice before joining and provide an alternative when possible. Use approved storage and delete temporary working lists when their purpose is complete. Keep conduct reports out of ordinary activity folders.
#respond|Respond to a concern privately
<b>1 · Stop the immediate behaviour.</b> Pause the session or restrict disruptive participation if you can do so safely. If anyone faces immediate danger, prioritise getting to safety and use appropriate local emergency or campus support.
<b>2 · Let the person choose how to talk.</b> Move to a private channel they’re comfortable with. Listen without demanding proof or asking them to repeat the account in a group.
>Thank you for telling me. What would help you feel comfortable right now? I can explain who handles concerns and what I may need to share. Is this a safe way to follow up with you?
<b>3 · Use the designated route.</b> Explain who needs to know. Share only necessary details with the designated responder. If that person is involved, use the alternate route. Avoid promising absolute confidentiality or a particular outcome.
<b>4 · Confirm the next step.</b> Agree on a safe way to follow up. Ask the designated responder to acknowledge receipt. If the route fails, escalate privately to an uninvolved GLT organiser or appropriate campus support. Avoid public investigations or forced mediation.
#example|Example · unwanted direct messages
A participant tells you another attendee keeps messaging her after she asked them to stop. Check whether she wants help limiting contact, offer an alternative way to participate and explain the reporting route. Do not forward screenshots to your circle or ask the two people to reconcile publicly.
If either reporting contact is missing, use an established private GLT organiser channel to request an uninvolved responder. Keep identifying details out of the initial request.
@@templates|Templates|file
Copy a draft, replace the brackets and read it once from the recipient’s point of view. Use the language and formality your audience prefers. Only send information and commitments you can verify.
#invite|Invite students
>Hi! We’re running [activity] for women at [college] on [day, date and time IST] at [approved venue or link]. In [minutes] you’ll leave with [specific outcome]. [Experience or device needed]. Join in [languages]. Free to attend. [How to opt in]. For access questions, message [private contact].
<b>Example · casual Hinglish</b>
>Hey! Project banana hai but team nahi mil rahi? [Date] ko [time IST] par hum 20 minutes ke liye mil rahe hain. Coding experience zaroori nahi hai. Writing, design aur research mein interest hai toh bhi join kar sakti ho. [Venue or link]. Interested ho toh privately reply kar dena.
#permission|Request college permission
>Subject — Request to host [activity] on [date]\n\nDear [name or title],\nI’m [name], a [year and course] student and Girls Leading Tech campus lead. Students have asked for help with [need]. I’d like to request permission to run a free [duration] session for [group and estimated size] at [venue and time].\n\nParticipants will [activity] and leave with [outcome]. We need [room or equipment]. [State the agreed supervision, access and cost arrangements.] We’ll follow campus guidelines and finish by [time]. Could you advise on approval and any conditions before we announce it?\n\nThank you,\n[name and approved contact]
#partner|Invite another club
>Hi [name], your club’s work on [specific initiative] complements something students have asked us for. Would you be open to planning [one activity] for [audience]? We could handle [task] and would value help with [task]. This is an exploratory conversation, subject to both teams’ approvals. Would [time] work for a 15-minute planning chat?
#reminder|Send a reminder or postponement
>Quick reminder for [activity] on [date] at [time IST]. We’ll finish at [time]. Join via [details]. Bring [materials]. If your plans changed, no worries. [Recap option]. For access support, contact [route].
>Update for [activity] on [date]. We need to postpone because [brief, non-personal reason]. Please don’t travel to the venue. We’ll update [channel] by [date and time IST]. Meanwhile, you can try [optional resource]. Sorry for the change.
#intro|Ask before introducing two people
>Hi [name], another student is exploring [shared interest] and can meet [time]. Would you like an introduction? If yes, what name and contact method may I share with her? It’s completely fine to decline.
Send separately to both people. Once both agree, use only the details each approved.
#recap|Share the recap
>Thanks for joining [activity]. We tried [action] and learned [lesson]. If you missed it, start with [link or text summary]. A small next step is [task] by [date]. We’re meeting again [details if confirmed]. You can reply privately with one thing to improve.
#thanks|Thank a guest
>Hi [name], thank you for showing us [specific example]. After your session, [anonymous observation or next step]. May we share [specific resource] with [audience]? We’ll respect your preference either way. Thank you for your time.
#feedback|Ask for honest feedback
>What did you manage to do today? Which step slowed you down? If we repeated this, what’s one change you’d suggest? You may skip any question. Please leave out other people’s personal details.
>Just checking in after [activity]. Did you get to try [action]? “Yes”, “still planning” or “no” are all useful. If you want help, what was the sticking point?
#more|More copyable scripts
[Introduce yourself](#first-week/setup) · [Ask for five minutes](#listening/invite) · [Invite a speaker](#speakers/ask) · [Brief a guest](#speakers/brief) · [Agree on a joint project](#collaboration/brief) · [Take a break](#flexibility/pause) · [Check in monthly](#impact/checkin) · [Hand over](#handover/pack)
@@research|Program research|book
Read these comparisons when you want to understand why a practice is in the guide. Each source describes a programme or method. The GLT activities and suggested measures are our own adaptations. Participation figures alone cannot tell us which practices caused a result.
#community|Belonging and leadership
@report|Girls Who Code reported College Loops at 300 campuses in 2024. That reach shows a model used in varied campus settings. It does not tell us the right size for a GLT circle.
@loops|College Loops combines regular student-led meetings with opportunities to connect with professionals. For GLT, try a recurring small circle with a text recap. At the midpoint ask “Is there a lead outside your college you could ask for help?” Follow up with anyone who wants an introduction.
@field|GitHub Field Day grew from a student organiser’s concern about passing experience on before graduation. Try a discussion where each lead brings one mistake and one useful practice. Test the result by asking a new lead to run a session using only the handover note.
@experts|GitHub’s fall 2022 MLH Fellowship story describes three Campus Experts working with open-source maintainers. GLT can use a lighter form of supervised practice. Have a lead draft one resource, get a peer review and teach another campus how to use it. Track whether anyone reuses it.
#indian|Indian campus examples
@cummins|The ACM-W CCEW events page includes technical writing, ideation and coding formats. A choice of roles lets a lead invite a writer or researcher to make a specific contribution. Ask a participant from another discipline which part she could own next time.
@stanley|The Stanley College and BITS Hyderabad account shows two institutions organising around shared problem statements. GLT pairs can divide preparation and testing. Ask each campus to name one change it made because of the other campus’s feedback.
@solution|Google’s 2024 finalist profiles name mentors and describe student projects including Saheli and Spoon Share. A GLT demo can show one difficult constraint and one change after feedback. See the project exercises under Work across campuses.
@fem|The 2023 finalist list includes Femunity from VIT. A short prototype test lets a lead explore whether a new member can find a support route. Use fictional profiles and avoid collecting real incidents in a design exercise.
#review|What to review in the pilot
|Point in time|Ask the leads|What GLT could change
|First fortnight|Could you find your contact and pick a first task?|Clarify onboarding and add a buddy where requested.
|Month 3|How much time did the last activity take, including messages?|Reduce scope if typical work exceeds four hours. Offer an asynchronous option.
|Month 3|Whose participation was difficult and why?|Try a different language, time or device-friendly format.
|Month 6|What got reused and what should stop?|Keep tested resources, retire unused requirements and record decisions.
Check separately with active, paused and returning leads where they consent. Someone who stepped away may have a different account of the workload. Keep feedback voluntary and share a short explanation of what changed.
#reading|Practical reading list
These sources are linked next to the activities they inform. Use this index to return to a specific guide or example. External pages can change. Confirm dates and eligibility on the organiser’s site before you circulate an opportunity.
%reading
@@updates|Guide updates|clock
The handbook is a working draft for the founding cohort. The GLT programme team should confirm the official terms before inviting students to rely on them.
#current|January 2027 · v0.2
Added a six-month worked example, eight timed activities, student projects from India, scripts in English and Hinglish, an accessible event checklist, support for exam breaks, troubleshooting and handover material. You can now search for a particular section, copy its link and filter activities.
#earlier|1 January 2027 · v0.1
First draft of the six-month structure, contribution paths, peer circles and recognition proposal. Cohort dates, size, eligibility, workload, recognition and private reporting arrangements still need GLT confirmation.
#changes|Suggest a change
Use Copy link on a topic or the link icon beside a heading. Send the note to your circle coordinator in the agreed channel. For a safety concern, follow [private reporting](#conduct/respond) instead.
>Guide link — [section]\nI was trying to [task].\nThe confusing or outdated part was [detail].\nSuggested wording or tested alternative — [change].\nOriginal source, if available — [link and date checked].
The programme owner should review suggestions monthly, correct broken links and document what changed here. Tell leads directly if a revision affects eligibility, workload or completion. Do not apply a new expectation retroactively.
`

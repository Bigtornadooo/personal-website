/* ============================================================================
   Bigtornado reviews mods: the data behind the reviews section.

   Only you can add or change reviews: this file lives in your GitHub repo, and
   only accounts with push access to Bigtornadooo/personal-website can change
   it. Everyone else can read the published page, nobody else can edit it.

   To add a review: copy the TEMPLATE at the bottom into the list below, fill
   it in, commit and push. GitHub Pages updates the site in about a minute.
   The section stays hidden until at least one review is in the list.

   Fields
     code, title      Module code and full title.
     taken            When you took it, e.g. "AY2025/26 Sem 1".
     mcs              Units (MCs).
     grade            Optional. Leave it out if you would rather not say.
     verdict          One honest line. Shown on the collapsed row.
     review           One or more paragraphs, as a list of strings.
     ratings          1 to 5 each. workload: how heavy. difficulty: how hard.
                      worth: how much it was worth taking.
     components       The assessment breakdown. weight is a percentage and the
                      weights should add up to 100. note is your take on that
                      component: how hard it really was, how to approach it.
     takeIf, skipIf   Who should take it, who should not.
     tips             Short, concrete tips for juniors.
     updated          Date you last edited the review, YYYY-MM-DD.
   ========================================================================== */
window.MOD_REVIEWS = [
  {
    "code": "MA1522",
    "title": "Linear Algebra for Computing",
    "taken": "AY2025/26 Sem 1",
    "mcs": 4,
    "grade": "A",
    "verdict": "Do not give up. The comeback is extremely possible for this mod.",
    "review": [
      "Projected grade was a B+, final grade was an A. I was assigned L2, but watched every one of Prof Jon Teo's lectures as well.",
      "PSA: this is for anyone looking for a little bit of solace in case you did badly for midterms or still don't know what is going on. I won't go into the details of the course, there are loads of comments already.",
      "Getting below the LQ for midterms was quite a crushing feeling. It was my first time failing math in a long while, and seeing all my friends get above median (some even 11/15 and above) really got me thinking: was I really that stupid?",
      "After reflecting post midterms, I realised that the strategy I used for A Levels (aka cram past year papers) was never going to work, because it can't be replicated for this course. The questions really test your understanding of Linear Algebra rather than the process to get to the answer. This course tests your instincts and the nuances of Linear Algebra, as I would like to describe it.",
      "Post midterms, I changed my working style: I learned to really understand each topic, and watched every attached YouTube video and more to get a feel of what each function does and its purpose. Towards the end of the course, if you really try, it will make sense, de trust!"
    ],
    "components": [
      {
        "name": "Midterm",
        "score": "5.83 / 15",
        "note": "Median was about 7.5 and the LQ about 6.5, if I remember right."
      },
      {
        "name": "Finals",
        "score": "Not disclosed",
        "note": "Counting my MCQ, it should be about 28.5 / 30."
      },
      {
        "name": "Assignments and quizzes",
        "score": "Full marks",
        "note": ""
      }
    ],
    "tips": [
      "Don't cram past year papers like for A Levels. Understand each topic properly.",
      "Watch the attached YouTube videos (and more) to get a feel for what each function does and why.",
      "Do sparring sessions with an AI like ChatGPT: keep asking questions to clear your doubts, and ask why your working towards an answer doesn't work.",
      "Many people taking this mod have the S/U mentality, so capitalise on this!",
      "Do not give up. Albeit a lot of hair will be dropped."
    ],
    "updated": "2026-10-18"
  },
  {
    "code": "CS1010A",
    "title": "Programming Methodology",
    "taken": "AY2025/26 Sem 1",
    "mcs": 4,
    "grade": "A",
    "verdict": "This mod requires a lot of attention to detail.",
    "review": [
      "Going into midterms, my strategy was to do many papers and then look at the answer key. Maybe it was my brain being super lazy after NS, but I would just glance through the solutions and think \"oh, I got it\" when in fact I didn't. I never thought to draw the box and pointer diagrams, and never thought to actually redo the solutions. I thought the brute force method of just doing papers would suffice, which led to my subpar midterm score.",
      "Heading into the practical, I did my due diligence of understanding the solutions. But I was unlucky and careless on the first question, which was really easy and worth about 5 marks. The solution was just a basic Fibonacci, but I wrote a simple recursion that passed all the given test cases without accounting for other cases, like higher values of n. I got 2/5 for it, losing precious marks that could have bumped me to the upper quartile.",
      "Those failures from the practical and midterms lit a fire under me. I would not only do practice papers, but take equal time to do the corrections as well, using AI to validate and check my solutions and slowly break down each mistake I made."
    ],
    "components": [
      {
        "name": "Midterm",
        "score": "31 / 60",
        "note": "Upper quartile 35, median 28, if I remember right. There was progressive grading."
      },
      {
        "name": "Practical",
        "score": "13.5 / 20",
        "note": "Upper quartile 16, median 14, if I remember right."
      },
      {
        "name": "Finals",
        "score": "88 / 100",
        "note": "Upper quartile 80, median 75, if I remember right."
      }
    ],
    "tips": [
      "Draw the box and pointer diagrams, and actually redo the solutions instead of just glancing through them.",
      "Test your code beyond the given test cases (for example, larger values of n).",
      "Spend as much time on corrections as on the paper itself. Sometimes reviewing the solutions takes longer than doing the paper, and that's fine.",
      "Mental hack: put \"do the paper\" and \"review the solutions\" as two separate checkboxes on your to-do list, so each one is a task of its own."
    ],
    "updated": "2026-10-18"
  },
  {
    "code": "BT1101",
    "title": "Introduction to Business Analytics",
    "taken": "AY2025/26 Sem 1",
    "mcs": 4,
    "grade": "A-",
    "verdict": "Really one of those mods that tests whether or not you want to stay in BZA.",
    "review": [
      "This module was really a lot. Out of my three core mods, I always saw this as my likeliest A, since my TA commented that I was one of the highest for the midterm. Sadly it didn't happen. I believe my finals MCQ was near full marks, but I had a lot of problems with my R. Due to time constraints I focused on doing the paper instead of following the formatting in the template. I didn't manage to finish the finals and left about 6 marks blank, same as a lot of people.",
      "As an intro to BZA mod, looking back I do see its purpose, but the way they threw all that content at us was a bit crazy. And don't get me started on the midterm being in week 9 testing week 1 to 6 content, which led to a serious backlog of week 7 onwards.",
      "Overall I liked the content. A lot of it was very interesting, and taking Linear Algebra at the same time really opened my eyes to the world of machine learning: how so many vector variables can use regression to create a best fit line, PCA, and so on. I know a lot of people struggle in this mod, but if you stay interested in the content and actually go and source YouTube videos to understand how the different mechanisms work, I think you'll be fine."
    ],
    "components": [
      {
        "name": "Midterm",
        "score": "25 / 30",
        "note": "Upper quartile 23, median 20, if I remember right."
      },
      {
        "name": "Assignments",
        "score": "3 full marks",
        "note": "I forget the rest."
      },
      {
        "name": "Finals",
        "score": "Not known",
        "note": "MCQ probably near full marks, but I struggled with the R section and left about 6 marks blank."
      }
    ],
    "tips": [
      "The midterm is in week 9 and tests weeks 1 to 6, so don't let week 7 onwards pile up.",
      "Get comfortable with R before the finals. That is where I ran out of time.",
      "Source YouTube videos to understand how the different mechanisms (regression, PCA and so on) actually work."
    ],
    "updated": "2026-10-18"
  },
  {
    "code": "IS1108",
    "title": "Digital and AI Ethics",
    "mcs": 4,
    "grade": "A-",
    "verdict": "Terrible mod all around, the epitome of formal education: a prerequisite you clear just to get a degree.",
    "review": [
      "Lowkey forgot what I got for most of my grades, but this was a terrible mod all around. Really bad mod, the epitome of formal education where you need to clear prerequisites just to get a degree. Got lucky to get an A- I guess."
    ],
    "components": [
      {
        "name": "Midterm",
        "score": "21 / 30",
        "note": "Upper quartile 23, median 21, if I remember right."
      },
      {
        "name": "Group project",
        "score": "Upper",
        "note": ""
      }
    ],
    "updated": "2026-10-18"
  },
  {
    "code": "IS2218",
    "title": "Digital Platforms for Business",
    "taken": "AY2025/26 Sem 1",
    "mcs": 4,
    "grade": "B+",
    "verdict": "An eye opener for how the unstructured learning of university can haunt you.",
    "review": [
      "This mod was an eye opener for me, as I found out how the unstructured learning of university could haunt somebody. Coming in, the practices the Professor gave us made me think this would be an easy module lmaoooo. However, I found out the hard way during midterms that most people taking this mod have already taken ACC1701, a more in-depth accounting course from the business school itself. I was severely underprepared and found myself shitting the bed when I opened the first question of the midterms LOLLL.",
      "Luckily my finals were slightly above median, which helped me recover to a B+. Be prepared that the practices will not tally with the actual paper. The grading distribution is also a bit weird: my friend who got 9 and 12 got a B, and my friend who got 12 and 16 got an A-.",
      "The whole course is basically out of 40 marks, split into two 1 hr Examplify papers, sprinkled with a few assignments here and there, and recorded lectures with no tutorials. Great for freeing up your timetable."
    ],
    "components": [
      {
        "name": "Midterm",
        "score": "9 / 20",
        "note": "Median 12, if I remember right."
      },
      {
        "name": "Finals",
        "score": "13 / 20",
        "note": "Median 11, if I remember right."
      },
      {
        "name": "Assignments",
        "score": "Full marks",
        "note": "Should all be full marks."
      }
    ],
    "tips": [
      "Most people taking this mod have already done ACC1701. If you haven't, prepare beyond the given practices.",
      "The practices will not tally with the actual paper.",
      "It's two 1 hr Examplify papers out of 40 marks, recorded lectures and no tutorials, so it frees up your timetable."
    ],
    "updated": "2026-10-18"
  },
  {
    "code": "CS2040",
    "title": "Data Structures and Algorithms",
    "taken": "AY2026/27 Sem 1",
    "mcs": 4,
    "verdict": "Quite straightforward and the effort you put in shows, but it can also feel like an IQ test.",
    "review": [
      "Final grade is not out yet, so this is based on my marks so far. The module is quite straightforward, and the effort you put in is likely proportional to the final outcome. At the same time it is also an IQ test, and some questions can leave you staring at a wall.",
      "Some people go extra and bring in all sorts of LeetCode questions. A few said it worked, but to me that is a huge gamble. Most of what is said in NUS mods is already self explanatory, so I just followed what was taught and tried my best to catch up each week, and that was fine.",
      "Workload felt like 7/10 with AI, since some of the submittable work can be done very fast. If you want to do it all diligently without AI, it can reach 9 or 10."
    ],
    "ratings": { "workload": 4, "difficulty": 4, "worth": 5 },
    "components": [
      { "name": "Tutorial and lab attendance, participation", "score": "Full marks", "note": "5% in total, free marks if you show up." },
      { "name": "In-lab assignments", "score": "Full marks", "note": "10%." },
      { "name": "Take-home assignments", "score": "Full marks", "note": "4%." },
      { "name": "Written assessment", "score": "38 / 40", "note": "8%. Median 28, if I remember right." },
      { "name": "Visualgo quizzes", "score": "10 / 10 and 8 / 10", "note": "4% each." },
      { "name": "Midterm", "score": "56 / 90", "note": "25%. Upper quartile 57, median 49, lower quartile 41, if I remember right." },
      { "name": "Finals", "score": "71.5 / 100", "note": "40%. Upper quartile 72, median 61.5, lower quartile 50.8, if I remember right." }
    ],
    "tips": [
      "Spend more time on the MCQ section, it can be tricky. Read each question carefully.",
      "Follow what is taught and try your best to catch up every week. That is good enough.",
      "Do not count on LeetCode as a shortcut. Some people swear by it, but it is a gamble.",
      "Lock in the attendance, lab and assignment marks. That is about 19% before any exam."
    ],
    "updated": "2026-12-19"
  },
  {
    "code": "ST2334",
    "title": "Probability and Statistics",
    "taken": "AY2026/27 Sem 1",
    "mcs": 4,
    "verdict": "A tough ride this sem, especially weeks 1 to 6, but it made me appreciate statistics more.",
    "review": [
      "Final grade is not out yet, so this is based on my marks so far. As a BZA student, it seems like every sem we take the wrong mod at the wrong time. People from last sem reported this one to be easy, just JC knowledge, but this sem was a different story, especially the first half. The week 1 to 6 content was really hard to follow, and I found the explanations difficult to understand.",
      "The format was a roughly 30 minute lecture video each week explaining the concepts, while the live lectures tackled application questions using those concepts. The questions could be complex, with multiple concepts roped in, and the slides were often indirect. It took more brainpower to work out what the question was even testing than to actually solve it.",
      "That said, the rigour made me appreciate statistics even more, for example how trusting the long run process works. The later half of the semester was okay. Still difficult, but doable.",
      "Workload felt like 7/10 with AI. If you want to do the quiz questions properly without AI, it can reach 9 or 10 if you want to be diligent."
    ],
    "ratings": { "workload": 4, "difficulty": 5, "worth": 5 },
    "components": [
      { "name": "Tutorial attendance", "score": "Full marks", "note": "5%." },
      { "name": "Online quizzes", "score": "Full marks", "note": "10%. Best score per quiz counts, capped at 200 marks." },
      { "name": "Midterm", "score": "20 / 24", "note": "25%. Upper quartile 17, median 15, lower quartile 12, if I remember right." },
      { "name": "Finals", "score": "Not known", "note": "60%. Out of 40 marks, 10 from the first half of the sem and 30 from the last half. It was a tough paper." }
    ],
    "tips": [
      "Do not go in expecting it to be just JC knowledge. The application questions go well beyond that.",
      "Watch the weekly lecture video before the live lecture, since the live session assumes you know the concepts.",
      "The finals is 10 marks from the first half and 30 from the last half, so the second half carries more.",
      "If you want to really learn it, do the quiz questions properly without AI, even though it takes much longer."
    ],
    "updated": "2026-12-19"
  },
  {
    "code": "BT2101",
    "title": "Business and Big Data Analytics",
    "taken": "AY2026/27 Sem 1",
    "mcs": 4,
    "verdict": "The same key ideas repeated weekly and made easy to follow, but the syllabus and finals are the unknowns.",
    "review": [
      "Final grade is not out yet, so this is based on my marks so far. This mod felt like the same thing repeated weekly: the key assumptions and principles. The content has been toned down and made super easy and straightforward to follow through the weeks.",
      "The toughest part was navigating the syllabus and guessing how hard the finals would be, since there were not many practice papers and the syllabus kept changing. The finals felt difficult compared to the practice papers, but I think it was still okay.",
      "The greatest challenge is that there is no midterm, so people push studying to the back. I think that is doable. For the weekly submissions, I tried to do every week myself first, then used AI to check my work.",
      "I gave it a 3 for worth it because I don't really see how important omitted variable bias is in the real world. If we used OVB for everything, everything could be OVB, so where do you draw the line? I'm still not sure."
    ],
    "ratings": { "workload": 4, "difficulty": 4, "worth": 3 },
    "components": [
      { "name": "Final exam", "score": "Not known", "note": "40%. Difficult compared to the practice papers, but I think it was still okay." },
      { "name": "Empirical Report 1", "score": "Full marks", "note": "12.5%." },
      { "name": "Empirical Report 2", "score": "Full marks", "note": "12.5%." },
      { "name": "Weekly assignments", "score": "Full marks so far", "note": "30%. Best 8 of 10 count." },
      { "name": "Participation (surveys)", "score": "Full marks", "note": "5%." }
    ],
    "tips": [
      "There is no midterm, so start studying early instead of leaving it all for the end.",
      "Do not rely on the practice papers alone. The finals felt harder than they did.",
      "Keep an eye on the syllabus, because it keeps changing.",
      "Do each weekly assignment yourself first, then use AI to check your work. Only the best 8 of 10 count."
    ],
    "updated": "2026-12-19"
  },
  {
    "code": "GEC1044",
    "title": "Chinese Medicine: Theory and Practice",
    "taken": "AY2026/27 Sem 1",
    "mcs": 4,
    "verdict": "A good non-examinable mod. Light effort, and the field work turned out to be fun.",
    "review": [
      "Final grade is not out yet, so this is based on my marks so far. It was not a mod I particularly cared about, but I was lucky to have good groupmates who carried the report writing, while I handled the interview portion for the group.",
      "The interview was with a TCM shop near my home. While chatting with the shop owners, I found out they remembered me, because my late grandfather always bought bird nest fern from them. That was a nice surprise.",
      "For the individual report, I tied it to my daily schedule as an athlete and how tired I often feel, and made a video as well, edited with the help of Claude. Connecting it to my own life made it very fun to do.",
      "The forum discussion was a piece of cake. I think it is mostly there to be part of the grading system."
    ],
    "ratings": {
      "workload": 2,
      "difficulty": 1,
      "worth": 3
    },
    "components": [
      {
        "name": "CA1: Tutorial participation",
        "score": "Not known",
        "note": "20%."
      },
      {
        "name": "CA2: Online forum",
        "score": "Not known",
        "note": "20%. A piece of cake."
      },
      {
        "name": "CA3: Group field work",
        "score": "A",
        "note": "30%. My part was the interview with a TCM shop."
      },
      {
        "name": "CA4: Final project (individual)",
        "score": "Not known",
        "note": "30%. A report and a video."
      }
    ],
    "tips": [
      "Pick groupmates you work well with and split the work by strengths. I took the interview.",
      "Choose a field work location you can get to easily, ideally somewhere you already know.",
      "For the individual report, connect it to your own life. It makes it easier and more fun.",
      "Do not stress about the online forum."
    ],
    "updated": "2026-12-19"
  },
  {
    "code": "PF1101A",
    "title": "Fundamentals of Project Management",
    "taken": "AY2026/27 Sem 1",
    "mcs": 4,
    "verdict": "A lot of content, but you don't need to follow all of it. The group report is really about being resourceful.",
    "review": [
      "Final grade is not out yet, so this is based on my marks so far. The content was a lot, but it is not necessary to be in tune with all of it.",
      "What my group and I did was, while other groups were presenting, I would already work on how to divide next week's presentation into parts for my groupmates to follow.",
      "For the individual reflections, I put in my personal experience at SIA Engineering as well. For the group final report, it is good to take inspiration from past reports by seniors. The project is very much about resourcefulness and being able to find information to choose and improve your project.",
      "I found it interesting to see the behind the scenes of projects, the scopes and the bottlenecks that can come up."
    ],
    "ratings": {
      "workload": 2,
      "difficulty": 2,
      "worth": 4
    },
    "components": [
      {
        "name": "Quizzes",
        "score": "Full marks",
        "note": "5%."
      },
      {
        "name": "Tutorials",
        "score": "Full marks",
        "note": "10%."
      },
      {
        "name": "Discussions",
        "score": "Full marks",
        "note": "10%."
      },
      {
        "name": "Individual reflections essay",
        "score": "Not known",
        "note": "25%. I brought in my own experience at SIA Engineering."
      },
      {
        "name": "Group report on project plans",
        "score": "Not known",
        "note": "50%."
      }
    ],
    "tips": [
      "You don't need to be in tune with all the content. Focus on what the assessments need.",
      "While other groups present, plan how to split next week's presentation among your groupmates.",
      "Take inspiration from past reports by seniors for the group final report.",
      "Bring your own experience into the individual reflections."
    ],
    "updated": "2026-12-19"
  },
  {
    "code": "IS2101",
    "title": "Communicating for Professional Impact",
    "taken": "AY2026/27 Sem 1",
    "mcs": 4,
    "verdict": "A mod about professionalism. The early start is the hard part, and it felt like a sneak peek into corporate life.",
    "review": [
      "Final grade is not out yet, so this is based on my marks so far. This mod is very much about professionalism. My group missed the mark on the first report. I thought we would do well, but there was not much clear direction or rules, and we could have consulted our instructor more on what was expected.",
      "Assignment 2, the presentation pitch, was fun. Unlike JC project work, I tried to wing the presentation a bit more. Eye contact and hand gestures mattered, and I took many of the points our instructor raised during the rehearsal and reworked the pitch.",
      "For assignment 3, the project debrief, I tried not to say bad things and instead reframed feedback to be encouraging, with how the person could work on it from there. Posture and receptiveness matter when you receive feedback from teammates. We finished much earlier than expected. Our instructor commented that it could have been a more random feedback session, whereas we only gave feedback to the person on our left.",
      "The schedule was the tough part: every Tuesday 9am to 12pm, starting from week 2. Still, it felt like a sneak peek into corporate life, and you can see people competing for class participation points. I think I brought good energy to the class, and my scores for assignments 2 and 3 reflect that."
    ],
    "ratings": {
      "workload": 2,
      "difficulty": 2,
      "worth": 3
    },
    "components": [
      {
        "name": "Assignment 1: Proposal",
        "score": "68.3%",
        "note": "25%. My group missed the mark here."
      },
      {
        "name": "Assignment 2: Presentation pitch",
        "score": "80%",
        "note": "30%."
      },
      {
        "name": "Assignment 3: Project debrief",
        "score": "83.3%",
        "note": "25%."
      },
      {
        "name": "Professional impact",
        "score": "Not known",
        "note": "20%."
      }
    ],
    "tips": [
      "The first report has few clear rules, so ask your instructor early what is expected.",
      "Use the rehearsal feedback. Take the points raised and rework your pitch.",
      "For presentations, eye contact and hand gestures matter more than you think.",
      "When giving feedback, be encouraging and say how the person can build on it. When receiving it, stay receptive.",
      "Class participation counts, so contribute real points instead of forcing questions."
    ],
    "updated": "2026-12-19"
  }
];

/* TEMPLATE (copy into the list above, then fill in):
  {
    code: "CS2040",
    title: "Data Structures and Algorithms",
    taken: "AY2026/27 Sem 1",
    mcs: 4,
    grade: "",
    verdict: "",
    review: [
      "",
    ],
    ratings: { workload: 3, difficulty: 3, worth: 3 },
    components: [
      { name: "Final exam", weight: 40, note: "" },
      { name: "Midterm", weight: 20, note: "" },
      { name: "Labs", weight: 20, note: "" },
      { name: "Problem sets", weight: 20, note: "" },
    ],
    takeIf: "",
    skipIf: "",
    tips: [
      "",
    ],
    updated: "2026-12-10",
  },
*/

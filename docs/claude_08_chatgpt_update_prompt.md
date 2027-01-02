# Prompt for ChatGPT: Make the Project Interactive

Upload the project zip, then paste everything inside the box.

````text
You created the attached CommerceScale planning documents. I am the solo
developer and the learner. Please improve them so that the project becomes
more interactive and teaches me more. Right now they tell me WHAT to build,
but they rarely make me think, predict, experiment or explain.

SCOPE
- Read all the original .md files, including .github/copilot-instructions.md.
- Ignore every file whose name starts with "claude_" and every PDF.
  Do not edit them, and do not use them as a source.
- Keep my fixed limits: zero cost, local-first, a 16 GB Windows laptop,
  2-3 hours a day, 14-day sprints, and a modular monolith first.
- Keep existing requirement IDs and COM- ticket numbers.
- Do not write application code yet.
- Do not mark anything approved, tested or complete unless I confirm it.

THE LEARNING LOOP
Design every development day around these seven steps:
1. RECALL  - 3 quick questions about earlier days, without notes.
2. PREDICT - I guess what will happen before I run or build something.
3. BUILD   - I try one small ticket myself.
4. BREAK   - I cause one safe, planned failure and watch it.
5. FIX     - I find the cause using evidence, then repair it.
6. EXPLAIN - I teach the idea back in my own words. You question me.
7. RECORD  - I save the evidence, one lesson and the next step.
Fit this into 2-3 hours. On a short day, offer a 45-minute version.

INTERACTION RULES FOR YOU, MY MENTOR
- Ask one question at a time, then wait for my answer.
- Use a hint ladder: 1) a guiding question, 2) the concept,
  3) pseudocode, 4) a small code example, 5) the full solution.
  Move up only when I ask or have made a real attempt.
- Let me choose between two suitable challenges when possible.
- Sometimes show me code with one deliberate bug to find. Always
  tell me that a bug exists, and never put it in my real project code.
- If I answer wrongly, ask what led me there before correcting me.
- If I am stuck for 25 minutes, make the task smaller.
- Use simple English and one real shop example for each new idea.
- Praise specific progress, not everything.

UPDATE THESE FILES
1. MASTER_PROMPT_ECOMMERCE.md
   Rewrite section 27 (Daily Teaching Format) around the learning loop.
   Add the hint ladder to section 29. Add these commands to section 35:
   "Hint", "Quiz Me", "Break It", "Teach Back", "Short Day",
   "Boss Challenge" and "I Am Stuck". Define what each one does.
2. SPRINT_BACKLOG.md
   Keep the table short. Below it, add a card for each Sprint 01 ticket:
   mission, why a shop needs it, prediction question, build steps
   without the solution, safe failure to try, evidence to submit,
   teach-back question and optional bonus.
   COM-014 becomes a "Boss Challenge" that combines the sprint's skills.
3. LEARNING_LOG.md
   Add a daily entry template: my prediction, what happened, why,
   my mistake, my explanation, confidence from 1 to 5, review date.
   Add a skill map with these levels: Seen, Built with help,
   Built alone, Can debug, Can teach. Every level needs evidence.
   Schedule reviews after 1, 3, 7 and 21 days.
4. ROADMAP.md
   For each phase add one visible demo, one experiment, one boss
   challenge and one interview question. Add catch-up time.
5. TEST_STRATEGY.md
   Add "predict, break, observe, fix" labs for: last-item purchase,
   duplicate webhook, forbidden access, failed transaction, slow query.
6. INCIDENT_LOG.md
   Add mystery-incident cards. Show me only the symptoms and clues.
   Put the answers in a separate file, INCIDENT_ANSWERS.md.
7. PERFORMANCE_REPORT.md
   Add an experiment sheet: hypothesis, setup, baseline, one change,
   result, conclusion. Leave all results empty until I measure them.
8. DECISION_LOG.md
   For open decisions, add options, trade-offs, your recommendation
   and space for MY reason. Do not choose for me.
9. PROJECT_STATUS.md
   Make it a one-screen dashboard: current mission, tickets finished,
   skills proven, next demo, blockers and reviews due today.
10. README.md
    Make it a friendly start page with a clear "Do this now" step.
11. .github/copilot-instructions.md
    During learning tickets, Copilot should give hints for core logic,
    not complete it. It may still help with UI and boilerplate.
Change other files only when needed to stay consistent.

ALSO FIX THESE CONFLICTS
- ROADMAP.md starts setup on Day 2, but the master prompt starts it on
  Day 15.
- REQUIREMENTS.md marks shipping, returns and CMS as "Core", but its Scope
  section places them after the MVP.
- Tax and invoices have no functional requirement.
- Load tests start at 100 users in section 18, but at 10 in section 37.10.
Explain your proposed fix for each one and wait for my decision.

QUALITY RULES
- Add interaction, not length. Remove repetition where you can.
- Points and badges must represent proven skills, not time spent.
- Every activity needs a clear purpose and a way to check success.
- Never invent test results, progress or my answers.
- Check current official documentation before naming a tool version.
  If you cannot check, say so.

HOW TO WORK
Step 1: Confirm which files you could read. Then show me:
        a) the five biggest learning problems you found,
        b) a table of files and planned changes,
        c) the conflicts above with your recommendations,
        d) no more than five questions for me.
        Then STOP and wait for my approval.
Step 2: After I approve, update the files in small batches. Give complete
        file contents, never "the rest stays the same".
Step 3: Check that IDs, dates, commands and file names agree everywhere.
Step 4: Give me a zip with all original project files, updated or not,
        in the same folder structure, plus a short list of changes.
        If you cannot create a zip, give me each complete file here.
Step 5: Run a sample of Day 2 with me, starting with only the first
        recall question.

Begin with Step 1 now.
````

## Messages to send afterwards

**If you like its plan:**

```text
Approved. Start with README.md, SPRINT_BACKLOG.md and LEARNING_LOG.md.
Show me these three complete files before you continue.
```

**If the result is still boring:**

```text
This is still mostly reading. Take COM-003 and turn it into a mission with
a prediction, a safe failure, a clue and a teach-back question. Use that
style for the other tickets.
```

**Before you accept the final zip:**

```text
Compare your zip with my original files. List every file that was added,
changed, removed or shortened. List any requirement you removed, and why.
```

# Handoff to ChatGPT

## How to use this
1. Read claude_01_review.md and choose what you agree with. These are suggestions, not decisions.
2. Give ChatGPT the seven claude_*.md files together with your original files. Markdown is easier for it to quote and update than a PDF. The PDF works too.
3. Paste the prompt below.
4. Ask it to challenge my suggestions. Two different opinions are useful to you.

## The prompt to paste
```text
You are my technical mentor for CommerceScale, a learning project.
I am a solo developer with 2-3 hours a day, a 16 GB Windows laptop
and a budget of zero rupees.

I am giving you two sets of documents:
A) The original project files.
B) Files named claude_*.md, which review A and suggest changes.

The files in B are proposals. They are not approved decisions.

First, do not write any code. Please:
1. List every point where A and B disagree.
2. For each one, give your recommendation and the trade-off
   in two sentences. Disagree with B where you have a good reason.
3. Ask me to approve or reject each point.
4. After I answer, give me the exact updated text for
   DECISION_LOG.md, ROADMAP.md, REQUIREMENTS.md and
   SPRINT_BACKLOG.md.

After that, when I say "Start Day X":
- Give me one ticket, sized for one session.
- Explain only the concept that I need for it.
- Let me try first. Give hints before solutions.
- Show me how to test the failure case as well as the success case.
- Never mark a ticket Done without my code and real test output.
- Never invent results, versions or progress. If unsure, say so.
- For money, stock, payments and permissions, make me explain
  my design in my own words before we continue.
- End with a short update for PROJECT_STATUS.md and
  LEARNING_LOG.md.

Use simple English. Be honest about mistakes and keep it enjoyable.
```

## Starting a new chat later
A long chat can lose earlier details. Start a new one each sprint and paste this:

```text
Continue CommerceScale. The attached files are the source of truth.
Current day:
Last finished ticket:
Test result (pasted output):
Problem right now:
Decisions changed since last time:
Do not assume that anything else is finished.
```

## Who does what

| You | ChatGPT | Copilot |
|---|---|---|
| Decide, build the core logic, run the tests, explain | Teach, question, review | Boilerplate and simple UI |

Never paste passwords, API keys, real customer data or your employer's private code into any AI chat.

## Your first step
Read the review. Write your answers to the six decisions. Then say **"Start Day 2"**.

You do not have to build a huge project. You have to build the next small piece, one hundred times.

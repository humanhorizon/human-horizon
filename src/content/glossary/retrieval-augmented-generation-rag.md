---
term: "Retrieval-augmented generation (RAG)"
seoTitle: "What is retrieval-augmented generation? | Human Horizon"
description: "Retrieval-augmented generation (RAG) lets an AI tool answer from your own documents. Learn how it works, why document quality matters and how to check."
short: "Retrieval-augmented generation (RAG) is a way of making an AI tool answer from your own documents. It first finds the most relevant passages in a trusted source, then uses them to write its answer."
date: 2026-11-11
updated: 2026-12-14
keyword: "what is retrieval-augmented generation"
category: AI basics
tags: ["Data"]
audience: ["AI and ops", "Managers"]
related: ["large-language-model-llm", "hallucination", "context-window", "workflow-automation"]
sources: []
notionPage: https://app.notion.com/p/fead0a6f047e837588688182f0024c00
publishedVersion: "2026-12-13T16:31:44.333Z"
---

## How it works

RAG has two steps.

1. **Retrieval.** When someone asks a question, the system searches a chosen collection of documents, such as policies, product sheets, past proposals or standard operating procedures. It picks out the passages most likely to hold the answer.
2. **Generation.** It passes those passages to the language model along with the question, and asks the model to answer using that material.

A general AI model does not know your prices, your processes or your clients. RAG gives it the right facts at the moment it answers, without retraining the model. Good set-ups also show which document each point came from, so the person reading can check it.

Two things decide how well it works. The first is the documents. If they are out of date, duplicated or contradict each other, the answers will be confidently wrong. The second is access. The system should only retrieve what the person asking is allowed to see.

## An example

The sales team at an industrial supplies distributor gets daily questions about product specifications. A RAG tool searches the company's datasheets and drafts each reply, quoting the datasheet it used. The salesperson opens the cited page, confirms the specification matches the customer's question and sends the reply. Answers that used to wait for the one product expert now go out the same day, still checked by a person.

## RAG vs training a model on your data

Training or fine-tuning changes the model itself. RAG leaves the model as it is and looks up your documents each time it answers. For most small businesses RAG is easier to keep current: update the document and the answers follow.

## Where Human Horizon fits

RAG is often the backbone of a useful internal assistant. To see the model behind it, read [Large language model (LLM)](/insights/glossary/large-language-model-llm). Human Horizon runs [hands-on AI workshops](/what-we-do/train) for teams and for individuals, and builds [custom AI workflows](/what-we-do/implement) around work a team already does.

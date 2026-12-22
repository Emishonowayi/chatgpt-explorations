# Beyond the Scroll
## Rethinking long conversations in ChatGPT

[Open the interactive bookmark prototype](../bookmarks/index.html) · [View the desktop preview](../assets/previews/Preview.png)

**Design question**  
How might we help people navigate, retrieve and reuse valuable information in long AI conversations without interrupting their flow?

The starting point was a recurring frustration. A sentence worth keeping can be easy to recognise while reading and difficult to find days later. The bookmark prototype explores that problem in a fictional Lisbon travel conversation. The other ideas below are hypotheses for research. Product capabilities can vary by platform and release.

## Three connected interactions

| Moment | What the person wants | Proposed interaction |
| --- | --- | --- |
| Save | “I’ll need this later.” | Select a passage and choose **Bookmark**. |
| Explore | “What does this mean?” | Select a phrase and use **Ask ChatGPT** to open a side conversation. |
| Reuse | “I want to combine these ideas.” | Select several passages with **Add to prompt**, then ask a question about them together. |

Each interaction starts with text selection. Test whether three actions fit comfortably in the menu, especially on small screens. Keep saving a passage a single action even if optional organisation tools are added later.

## Nine ideas to explore

### 1. Bookmarks · Working prototype

Someone wants to keep one useful sentence from a long answer. Place **Bookmark** beside **Ask ChatGPT** in the selection menu. A bookmark icon in the header opens a panel of saved excerpts from this chat. Selecting one returns to the exact passage and highlights it briefly in yellow.

The prototype supports saving, jumping, removing and undoing removal. Bookmarks are stored locally when browser storage is available. The chat and profile are fictional. The surrounding interface simulates ChatGPT.

**Open question** — What should happen when the source response is edited or regenerated?

### 2. Inline conversations

A reader encounters an unfamiliar phrase halfway through a response. Asking about it can pull them away from the paragraph they were reading. Open a follow-up in a side panel with the selected phrase quoted at the top. Closing the panel returns them to the same reading position.

**Open question** — When should a useful aside become part of the main conversation, and who decides?

### 3. Search within a conversation

Someone remembers a recommendation about a rainy afternoon but forgets the wording. Offer a search scoped to the current chat, with nearby text in each result and a jump to the original message. Compare literal matches with related passages and make the difference visible.

**Open question** — Can readers find a passage more reliably than with browser Find or the existing conversation outline?

### 4. Multi-select references

A designer wants the typography from one proposal, the colours from another and the layout from a third. **Add to prompt** collects each selection above the composer. Let people preview the original, remove a reference or label what they want to keep before sending.

**Open question** — Can people tell exactly what will be included in the next prompt? Start with text, then explore images, tables and code.

### 5. Compare responses

A writer likes the opening of one draft and the ending of another. Let them select two answers, compare them side by side and choose passages for a combined draft. Preserve the originals so they can check the result.

**Open question** — When does highlighting changes help, and when would plain side-by-side reading be easier?

### 6. Pick up where you left off

Someone returns to a project after several days and has forgotten what they agreed on. Offer a dismissible recap with decisions, open questions and links to the original messages. Clearly distinguish a suggestion from a confirmed decision.

**Open question** — What signals make a recap welcome, and how should a person correct it?

### 7. Context inspector

An answer keeps referring to a document or preference that no longer applies. Show verifiable information about relevant files, instructions and saved preferences. Separate sources available to the chat from sources known to have informed a particular answer.

**Open question** — What can the system reliably expose? Avoid implying that every influence on a response can be identified or switched off.

### 8. Conversation minimap

A person remembers that a useful table came just after a set of images. Add a slim navigation rail with markers for prompts, images, files, bookmarks and the current reading position. Reveal a preview on hover or keyboard focus and jump on selection.

**Open question** — Does the rail help people navigate faster than an outline, or does it add clutter? Test both short and very long chats.

### 9. Bookmark annotations

A reader returns to a saved quote weeks later and forgets why it mattered. Offer **Add note** after saving or from the bookmark panel. Keep notes visually distinct from the original answer. Explore collections and cross-chat retrieval only if people accumulate enough bookmarks to need them.

**Open question** — Do people want to explain why they saved something immediately, later, or rarely at all?

## Case-study outline

1. **Start with the moment of friction.** Show a useful passage disappearing into a growing conversation. Describe the original personal experience separately from any participant findings.
2. **Observe current behaviour.** Ask people to show how they last recovered an answer. Look for scrolling, copying, screenshots, search and repeated questions.
3. **Explain the design decisions.** Compare Bookmark with Star, a selection menu with message-level actions, and a side panel with a separate saved-items page.
4. **Demonstrate the flow.** Use the fictional Lisbon chat to show selection, saving, retrieval and the temporary highlight. Include removal and undo.
5. **Test the proposal.** Compare the existing experience with the prototype on equivalent tasks. Alternate the order to reduce the advantage of seeing the same material twice.
6. **Report what changed.** Show observed outcomes, failures and revisions. Present Explore and Reuse as future directions until tested.

### Research tasks for the shortlist

| Concept | Task to give a participant | What to observe | Follow-up question |
| --- | --- | --- | --- |
| Save | “Keep the café phrase for later. After looking through the packing list, find that exact phrase again.” | First action, time to recover the phrase, wrong jumps | “Where else would you expect to find it?” |
| Explore | “Find out what a tasca is, then continue reading from where you stopped.” | Whether the participant loses their place or rereads text | “Where would you look for that explanation tomorrow?” |
| Reuse | “Use the sketching advice, colour palette and photo challenge to ask for one creative afternoon plan.” | Missing references, copy-and-paste steps, corrections before sending | “Which parts do you expect the assistant to use?” |

**Save** and [**Explore**](../side-chat/index.html) have working interaction prototypes. Explore uses scripted replies. Reuse still needs a separate interactive flow. No participant results have been collected for this document.

## Product references to revisit

- [Finding chats, projects and files](https://help.openai.com/en/articles/10056348-finding-your-chats-projects-and-files-in-chatgpt) for the distinction between finding a chat and finding a passage.
- [ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) for conversation branching and changes to the interface.
- [Projects in ChatGPT](https://help.openai.com/en/articles/10169521-projects-in-chatgpt) for saving responses as project sources.
- [Memory in ChatGPT](https://help.openai.com/en/articles/8590148-memory-in-chatgpt) for existing personalisation controls.

## Alternative titles

- Designing for Continuity in Conversational AI
- Lost in Conversation — Improving Information Retrieval in ChatGPT
- Making Long AI Conversations Easier to Navigate
- What Happens After the Answer?

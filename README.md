# ChatGPT Explorations

Small changes I’d like to see in a product I use every day. Each exploration starts with a moment of friction in ChatGPT and tests one way to improve it through a working prototype.

An independent design project by [Emishonowayi](https://github.com/Emishonowayi). Unofficial and unaffiliated with OpenAI.

## Explore the collection

Open [index.html](index.html) locally after downloading the project. Each prototype opens in its own tab. Select any passage in the fictional conversation to compare the available actions. No server, installation or account is required.

| Experience | Hosted route | Selection menu |
| --- | --- | --- |
| [Bookmarks](bookmarks/index.html) | `/bookmarks/` | Ask ChatGPT · Bookmark |
| [Side chat](side-chat/index.html) | `/side-chat/` | Ask ChatGPT · Side chat |
| [All improvements](all/index.html) | `/all/` | Ask ChatGPT · Side chat · Bookmark |
| [Original](original/index.html) | `/original/` | Ask ChatGPT |

The homepage is the only place to switch experiences. The original is a simulated baseline. All four entry points use the same files under `shared/`. Keep the directories together when sharing offline. The earlier HTML filenames and query links remain supported.

## 001 · Bookmarks

Sometimes I want to save just one sentence from a long answer. How quickly can I find it again a week later?

![A fictional Lisbon conversation with a text selection menu and a bookmarks panel](assets/previews/Preview.png)

Open [Bookmarks.html](Bookmarks.html) locally in a browser. Select a passage, choose **Bookmark**, then open the bookmark icon at the top right. Choose an excerpt to jump back to it. A yellow highlight marks the original passage.

The chat uses fictional content and runs offline. Saved passages stay in the browser when local storage is available. The prototype simulates the chat interface and does not send messages to ChatGPT.

## 002 · Side chat

How can I ask a quick question about a passage and get back to reading without adding the detour to my original chat?

![A floating side chat attached to a word in the Lisbon itinerary](assets/previews/Side-chat-preview.png)

Open [Side-chat.html](Side-chat.html) locally. Try “What’s a tasca?” or select text in the itinerary and choose **Side chat**. Drag the window by its header on desktop, expand it into a tab, or minimise it to a floating header above the composer. Drag the minimised header to move it, or click it to restore your draft and conversation. The speech bubble with a plus beside the conversation title starts a fresh side chat. Selecting text and choosing **Side chat** starts another one with just that selection attached. Hover over a quote to preview it, then click to jump to the highlighted passage. Long pastes become document attachments that open in a side panel.

**Add to main chat** inserts the entire exchange as a collapsible thread and leaves your main draft intact. Use **Continue as a side chat** to resume it. Adding the updated conversation replaces the same thread. To reuse a single passage instead, select it and choose **Quote in main chat**.

This offline interaction study uses scripted responses. Switch between open tabs to resume drafts and replies. Close a tab to discard it, with a brief Undo option. Added threads last until you reload the page. Both composers simulate sending messages locally.

## Project files

The [collection preview](assets/previews/Collection.png) and demo screenshots live in `assets/previews/`. The sidebar SVG references are in `assets/icons/`. The working interface uses inline SVG in `shared/layout.js`. Local ZIP exports go in `downloads/` and stay out of Git.

## Research notes

[Beyond the Scroll](docs/Beyond-the-Scroll.md) collects nine ideas for long conversations, open questions and usability tasks. Bookmarks and Side chat have interactive prototypes.

The wordmark and several icons, including those for the sidebar, bookmarks and delete action, come from the ChatGPT web interface. The prototype includes original Lisbon illustrations.

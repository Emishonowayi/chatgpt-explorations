# ChatGPT Explorations

Small changes I’d like to see in a product I use every day. Each exploration starts with a moment of friction in ChatGPT and tests one way to improve it through a working prototype.

An independent design project by [Emishonowayi](https://github.com/Emishonowayi). Unofficial and unaffiliated with OpenAI.

## Try the prototype

Download the project and open [index.html](index.html) in a browser. No server, installation or account is required. Use **Playground** in the header (the sliders icon on smaller screens) to switch features while reading the same chat. Select text to compare the available actions.

| Entry point | Features | Direct route |
| --- | --- | --- |
| [Original](Original.html) | Baseline mockup | `index.html?demo=original` |
| [Bookmarks](Bookmarks.html) | Bookmarks only | `index.html?demo=bookmarks` |
| [Side chat](Side-chat.html) | Side chat only | `index.html?demo=side-chat` |
| [Playground](index.html) | Both on by default, with independent switches | `index.html` |

The three feature and baseline links open the same implementation in `index.html`. Keep these files together when sharing offline. Only the playground shows the switcher. Turning a feature off hides its controls and retains its state for the current session.

## 001 · Bookmarks

Sometimes I want to save just one sentence from a long answer. How quickly can I find it again a week later?

![A fictional Lisbon conversation with a text selection menu and a bookmarks panel](Preview.png)

Open [Bookmarks.html](Bookmarks.html) locally in a browser. Select a passage, choose **Bookmark**, then open the bookmark icon at the top right. Choose an excerpt to jump back to it. A yellow highlight marks the original passage.

The chat uses fictional content and runs offline. Saved passages stay in the browser when local storage is available. The prototype simulates the chat interface and does not send messages to ChatGPT.

## 002 · Side chat

How can I ask a quick question about a passage and get back to reading without adding the detour to my original chat?

![A floating side chat attached to a word in the Lisbon itinerary](Side-chat-preview.png)

Open [Side-chat.html](Side-chat.html) locally. Try “What’s a tasca?” or select text in the itinerary and choose **Side chat**. Drag the window by its header on desktop, expand it into a tab, or minimise it while you read. Use **Add to main chat** on a reply or text selection to create an editable draft.

This offline interaction study uses scripted responses. It keeps one side conversation in memory until you close it or reload the page. The main composer is a draft preview.

## Research notes

[Beyond the Scroll](Beyond-the-Scroll.md) collects nine ideas for long conversations, open questions and usability tasks. Bookmarks and Side chat have interactive prototypes.

The wordmark and several icons, including those for the sidebar, bookmarks and delete action, come from the ChatGPT web interface. The prototype includes original Lisbon illustrations.

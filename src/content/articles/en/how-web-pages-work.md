---
slug: how-web-pages-work
title: "What happens when you open a web page?"
description: "Follow a link from the first request to the rendered page, and learn to tell a slow response from a large download."
---

Imagine opening a café menu from a link. What looks like one page can arrive in several pieces. The browser first finds where to request the menu, receives a document, and uses it to load what it needs to display the page.

## From the link to the response

In an address such as `https://cafe.example/menu`, the domain is `cafe.example` and the path is `/menu`. If the browser needs to resolve the domain, the Domain Name System, or DNS, helps it find the service’s address. Once it has a connection, the browser makes an HTTP request for the menu. [MDN explains how a web request works](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works).

The server can return an existing document or generate one on demand. It might look up which dishes are available today before it responds. The response includes a status code. A `200` means the request succeeded. A `404` means the requested resource could not be found.

## How the menu reaches the screen

HTML organizes the content into headings, paragraphs, and links. CSS defines how it looks on different screens. JavaScript can add interactions such as a filter for vegetarian dishes. Photos, fonts, and some style sheets often come through separate requests. The browser can also reuse cached files when they are still valid.

That is why you can sometimes read the names of the dishes while the photos are still downloading. If the site requests prices separately, the page can also appear before the order buttons are ready.

## What to check when a page feels slow

Open the browser’s **Network** panel and reload. Compare the main document with the largest image. If the document spends a long time waiting for the first byte, look at response time and network latency. If most of the wait comes from downloading a photo, try a smaller version and measure again under the same conditions. [Chrome DevTools Network reference](https://developer.chrome.com/docs/devtools/network/reference/#timing-explanation).

Try the page on Wi-Fi and on mobile data. Write down what took time to appear, such as the menu text, the photo, or the order button. That observation gives you a place to start investigating.

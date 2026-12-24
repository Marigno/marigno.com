---
title : "I'm Building an App to Track Venezuela's Dollar Gap: Brecha"
author : "Diego Marigno"
date : "2026-12-24"
categories : 
 - stories
tags : ""
picture : 'Diego Marigno (2026)'
---

How much is a dollar worth in Venezuela? It depends on who you ask.

If you ask the Central Bank of Venezuela (BCV), you'll get the official rate. If you open Binance and look at what people are paying for USDT in bolívares, you'll get another one.

The space between those two numbers is what we call *la brecha*, the gap. And that's the name of the iOS app that I'm building: Brecha.

### Where this comes from

If you read [my story about Vissu](/stories/im-building-my-own-financial-app-vissu/), you may remember that I used Bitcoin to move money from Colombia to Venezuela. I didn't want to wait for hours until someone completed the transaction, so I used P2P marketplaces, and I was able to get money into my family's hands pretty quickly.

**[GUESS: That's when I learned to pay attention to the rate. When you're sending money home, the difference between one price and the other is not just a number on a chart, it's how much your family ends up with.]**

**[DIEGO: What made you start Brecha in 2026? Was there a specific day, a transfer, or a conversation? The lady on the plane is what makes the Vissu post work, so a real moment like that would be great here.]**

### What does Brecha do?

Brecha follows three things:

- The price of USDT in bolívares (USDT/VES) on Binance P2P, where people buy and sell directly with each other.
- The official BCV rates.
- The gap between both.

On top of that, it has historical charts, so you can see how the gap has been moving and not only where it is right now. It also has a signal, and push notifications.

**[DIEGO: What does the signal tell the user, exactly? And what triggers a notification: the gap crossing a number, a sudden move, a new BCV rate?]**

### Rules first, AI second

The signal in Brecha is based on rules. It's not an AI deciding things on its own.

**[GUESS: I did this on purpose. When it comes to money, I want to be able to know why the app is telling me something. With a rule, I can go and look at it. With an AI model, I can't always do that.]**

There is AI in Brecha, but it has a different job: it helps with sentiment analysis.

**[DIEGO: What does the sentiment analysis read (news, posts on X, Telegram)? Which model do you use? Does it feed into the signal, or is it shown separately?]**

### How I'm building it

Vissu is a web app, made with React and Next.js. Brecha is a different beast: it's an iOS app, written in Swift and SwiftUI.

For the backend I'm using Convex, with TypeScript. Vissu runs on Supabase, so this one is a change for me, too.

**[DIEGO: Why Convex this time, and not Supabase? How was it to go from React to SwiftUI?]**

**[DIEGO: What has been the hardest part so far? Getting the P2P prices, the BCV rates, the charts, the notifications?]**

In the Vissu story I wrote about going from copying and pasting out of ChatGPT to using Cursor. **[DIEGO: How do you code now? Which tools are you using for Brecha?]**

### Where it is now

Brecha is still in development, so you can't download it yet.

**[DIEGO: Is there a date, a TestFlight, or a waiting list that you want to share? Will it be free? A screenshot would fit well here, too.]**

With Vissu, I wanted to be certain of my finances. **[GUESS: Brecha comes from the same place. I can't close the gap, but I can at least see it clearly.]**

I'll continue to share the journey here.

Do you deal with the gap, too? Send me an email to [diego@marigno.com](mailto:diego@marigno.com) and tell me what you'd want an app like this to show you.

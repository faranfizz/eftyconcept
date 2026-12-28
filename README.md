# EFTY

Hefty on style.

EFTY is a concept clothing store for oversized streetwear. Big puffers, heavy jerseys, tracksuits and graphic tees, shown on faceless mannequins so the clothes carry the whole look.

Live at [eftyconcept.vercel.app](https://eftyconcept.vercel.app).

## What is in it

The hero mannequin falls on scroll and lands in a concrete studio with the rest of the crew. Hover a figure and it steps forward under the light. Tops and bottoms highlight separately, each with its own price tag, and each can go in the bag on its own. Sizes open in a small sheet with a size chart. The bag is a dark drawer with quantities and a subtotal. Checkout is not live, this is a concept store, so the checkout button says exactly that.

Below the studio is New Drops, garments on hangers on a rail in a quiet room. Brush past them and they swing, bump their neighbours and settle. Drag the rail and they lag and swing back.

## Stack

TanStack Start, React, Vite, Tailwind CSS and Nitro. Motion is plain CSS transforms and requestAnimationFrame, no animation library. Cart state lives in the browser, there is no backend.

## Run it

```bash
bun install
bun run dev
```

Build with `bun run build`.

Concept clothing store.

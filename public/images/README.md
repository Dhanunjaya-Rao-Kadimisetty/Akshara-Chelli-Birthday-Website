# 📸 How to Add Your Photos to Akshara's Birthday Gallery

## Step 1 — Copy your photos into this folder (`/public/images/`)

## Step 2 — Name them exactly as below:
| Filename           | Gallery Card  |
|--------------------|---------------|
| `photo1.jpg`       | Card 1 — "Our Favourite Hangout"     |
| `photo2.jpg`       | Card 2 — "Midnight Conversations"    |
| `photo3.jpg`       | Card 3 — "Celebrating You"           |
| `photo4.jpg`       | Card 4 — "Us Against The World"      |

## Step 3 — Supported formats:
You can use `.jpg`, `.jpeg`, `.png`, `.webp` — just rename to match above.

## Adding MORE photos:
Open `src/components/MemoryGallery.tsx` and add a new entry inside the `MEMORIES` array:
```js
{
  id: 5,
  title: "Your Custom Title",
  caption: "Your heartfelt caption here...",
  imgSrc: "/images/photo5.jpg",
  rotate: "rotate-1",
}
```
Then drop `photo5.jpg` into this folder. Done! ✨

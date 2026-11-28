/*
  TQ MEDIA: OUR WORK
  ------------------
  This is the only file you need to edit to add new work to the website.

  To add a photo:
    1. Put the full size photo in images/work/ (about 2000 px wide is plenty)
       and a smaller copy for the grid (about 900 px wide), e.g.
       images/work/takapuna-lounge.jpg and images/work/takapuna-lounge-sm.jpg
    2. Copy one of the blocks below, paste it at the TOP of the list, and change the details.

  Fields:
    image     the full size photo (opens when someone clicks)
    thumb     the smaller copy shown in the grid
    title     a short caption
    place     suburb or area (optional)
    type      "Interiors", "Exteriors", "Aerial", "Video" or "Events" (sets the filter buttons)
    featured  true = also show it on the home page (the first featured one shows biggest)

  To add a video (YouTube or Vimeo):
    { video: "https://www.youtube.com/embed/VIDEO_ID", thumb: "images/work/still.jpg",
      title: "Listing video", place: "Albany", type: "Video" },

  Newest first. Keep the commas between blocks.
*/
window.TQ_WORK = [
  { image: "images/work/deck-dusk.jpg", thumb: "images/work/deck-dusk-sm.jpg", title: "Indoor-outdoor flow at dusk", place: "North Shore", type: "Exteriors", featured: true },
  { image: "images/work/kitchen-island.jpg", thumb: "images/work/kitchen-island-sm.jpg", title: "Kitchen with waterfall island", place: "North Shore", type: "Interiors", featured: true },
  { image: "images/work/living-from-above.jpg", thumb: "images/work/living-from-above-sm.jpg", title: "Double-height living room", place: "North Shore", type: "Interiors", featured: true },
  { image: "images/work/front-exterior.jpg", thumb: "images/work/front-exterior-sm.jpg", title: "Street frontage", place: "North Shore", type: "Exteriors", featured: true },
  { image: "images/work/bathroom.jpg", thumb: "images/work/bathroom-sm.jpg", title: "Main bathroom", place: "North Shore", type: "Interiors", featured: true },
  { image: "images/work/entry-stairs.jpg", thumb: "images/work/entry-stairs-sm.jpg", title: "Entry and staircase", place: "North Shore", type: "Interiors" },
  { image: "images/work/balcony-view.jpg", thumb: "images/work/balcony-view-sm.jpg", title: "Balcony outlook", place: "North Shore", type: "Exteriors" },
  { image: "images/work/kitchen-bar.jpg", thumb: "images/work/kitchen-bar-sm.jpg", title: "Bar nook and kitchen", place: "North Shore", type: "Interiors" }
];

export interface Testimonial {
  id: string;
  name: string;
  product?: string;
  quote: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Sister M.W.",
    product: "Prayer Shawl",
    quote:
      "I received my prayer shawl during one of the hardest seasons of my life. The moment I wrapped it around me I felt the presence of God. I was healed of something I had been carrying for years.",
  },
  {
    id: "t2",
    name: "Minister D.J.",
    product: "Prayer Shawl",
    quote:
      "The anointing on this shawl is real. I felt it the second I opened the package. Minister LaTonya prays over everything she makes and you can feel it.",
  },
  {
    id: "t3",
    name: "Sister T.R.",
    product: "Lap Star",
    quote:
      "I ordered a lap star for my mother who was in the hospital. The nurses kept asking where it came from because there was such a peace in her room. She recovered fully.",
  },
  {
    id: "t4",
    name: "Elder C.B.",
    product: "Prayer Towel",
    quote:
      "I use my prayer towel every Sunday during altar call. People have been delivered under that towel. It is not just fabric — it carries something.",
  },
  {
    id: "t5",
    name: "Sister K.A.",
    product: "Greeting Card",
    quote:
      "She sent me a card during COVID when I could not see my family. I read it every day. It was exactly what I needed to hear. I still have it on my refrigerator.",
  },
  {
    id: "t6",
    name: "Brother L.T.",
    product: "Chosen T-Shirt",
    quote:
      "Every time I wear my Chosen shirt someone stops me and asks about it. It opens doors for conversation and ministry everywhere I go.",
  },
];

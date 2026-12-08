export interface FlowerWish {
  id: string;
  flowerName: string;
  petalColor: string;
  centerColor: string;
  wish: string;
  whisper: string;
}

export const WISH_GARDEN: FlowerWish[] = [
  {
    id: "w1",
    flowerName: "Blush Peony",
    petalColor: "#F6C9D5",
    centerColor: "#FFF9F0",
    wish: "May you always smile.",
    whisper: "Woh asli wali muskaan jo tumhari aankhon tak jaati hai.",
  },
  {
    id: "w2",
    flowerName: "Rose Blossom",
    petalColor: "#E99AAF",
    centerColor: "#FFF7FA",
    wish: "May your dreams come true.",
    whisper: "Har chhota aur bada sapna jo tumne chupke se dekha hai.",
  },
  {
    id: "w3",
    flowerName: "Cream Daisy",
    petalColor: "#FCE4EC",
    centerColor: "#F7D9A8",
    wish: "May you always feel confident.",
    whisper: "Bina kisi ke validation ke, apni roshni mein poori tarah.",
  },
  {
    id: "w4",
    flowerName: "Cherry Bloom",
    petalColor: "#F4B8C8",
    centerColor: "#FFF9F0",
    wish: "May you achieve everything you work for.",
    whisper: "Tumhari mehnat hamesha khoobsurat rang laaye.",
  },
  {
    id: "w5",
    flowerName: "Soft Lotus",
    petalColor: "#FADCE6",
    centerColor: "#E99AAF",
    wish: "May your heart always find peace.",
    whisper: "Har shor ke baad ek shaant aur mehfooz sukoon.",
  },
  {
    id: "w6",
    flowerName: "Warm Camellia",
    petalColor: "#F2AEC1",
    centerColor: "#FFFDF9",
    wish: "May you always feel valued.",
    whisper: "Kyunki tum sach mein bohot khaas aur anmol ho, Muskaan.",
  },
];

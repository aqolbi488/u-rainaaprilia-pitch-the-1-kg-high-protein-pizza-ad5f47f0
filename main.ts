import { mkdirSync, writeFileSync } from "node:fs";

const text = "Tonight, bake a real 1 kg high-protein pizza: knead 200g bread flour, 150g 0% Greek yogurt and 40g whey isolate into a chewy crust that blisters at the edges, spread 100g garlicky tomato passata, then pile on 200g part-skim mozzarella, 120g cottage cheese, 160g shredded chicken breast and 30g parmesan until it bubbles and browns. That's ~195g protein, about 24g per slice. Rest 10 minutes, stretch thin, bake at 250°C for 12 minutes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(text);
console.log(`chars: ${text.length}`);

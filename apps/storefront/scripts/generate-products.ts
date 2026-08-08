import fs from "fs";
import path from "path";

import { generateProducts } from "@/lib/generateProducts";


const products = generateProducts(20);


const filePath = path.join(
  process.cwd(),
  "data",
  "products",
  "products.json"
);


fs.writeFileSync(
  filePath,
  JSON.stringify(products, null, 2),
  "utf-8"
);


console.log(
  `✅ ${products.length} productos generados correctamente`
);
import { faker } from "@faker-js/faker";

import { brands } from "@/data/brands";
import { categories } from "@/data/categories";


export function generateProducts(amount = 20) {

  return Array.from(
    { length: amount },
    (_, index) => {

      const category =
        categories[index % categories.length];

      const brand =
        brands[index % brands.length];


      const price = faker.number.int({
        min: 10000,
        max: 250000,
      });


      return {
        id: faker.string.uuid(),

        name: faker.commerce.productName(),

        slug: faker.helpers.slugify(
          faker.commerce.productName()
        ),

        sku: faker.string.alphanumeric(10),

        description:
          faker.commerce.productDescription(),

        shortDescription:
          faker.commerce.product(),

        price,

        compareAtPrice:
          price + 15000,

        stock: faker.number.int({
          min: 5,
          max: 50,
        }),

        active: true,

        featured:
          faker.datatype.boolean(),

        category,

        brand,

        images: [
          {
            id: faker.string.uuid(),
            url: "/images/products/product-demo.jpg",
            alt: "Producto",
          },
        ],

        variants: [],

        reviews: [],

        createdAt:
          new Date().toISOString(),

        updatedAt:
          new Date().toISOString(),
      };
    }
  );
}
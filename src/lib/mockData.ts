import { Restaurant } from "@/types/restaurant";

export const restaurants: Restaurant[] = [
  {
    id: "anan-saigon",
    name: "Anan Saigon",
    description:
      "Elevated Vietnamese street food in a sophisticated setting, pushing the boundaries of traditional flavors with modern culinary techniques.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDltP2nhrYtrOO5sLkiEMWmMwkTgMQTaR7KUyvzfgT_uwW_JPCedBFdxbywaiCuJCso3sKaWKe1z1Ed2F6LoW2_hvRhKhbQoTfLqVKMke2wVQQdYCiLKwoIP6ERSXmRycWJRIAtSoEn7qN8jsOYRQ00nMfMLTRDMx_Iqr_I0g4ZVJ7YxF2Tpa3TqSVPW7e-1I2LDcUhaWPTmrFNKGvvI4nT7NveUPvnIeUlGPgTOma0yBwGm5ivk94yoF4ch0dmX7IzoC4KMYIXeXJ_",
    rating: 4.9,
    priceLevel: "$$$$",
    tags: ["Top Rated", "Fine Dining"],
    location: "District 1, Ho Chi Minh City",
    address: "89 Be Quay Street, D1",
    hours: "11:00 AM – 11:00 PM",
    menu: [
      {
        id: "anan-wagyu-pho",
        name: "Wagyu Pho Consommé",
        description:
          "A5 Wagyu beef, 24-hour clarified bone broth, fresh heirloom basil, handmade rice noodles.",
        price: 28,
        image:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuDB-7zq8Lp4AhnMUEMcw2m16eoq4GEW-w5oYILTnwReUXMd-7c25tCOr2Gyid1Y7m5zygP84cwAl3k8djVlq_ZeqlNbllDoELm5rkcY0i00k-K1iwrCxflimoCeMoGdz4nFlY9eSMhSgJsFLr3RA3ydISWrv2-U_JQ4LgBa-ttCm8kAumG_GRZGQ7jUplDvJs0wON-S_JhPZPw9N0zYkSvos4AUQNPfv94y7tcM5CUjo8sULICiu6a86bBMO1xZw8bxn8CYfUEd3Y5S",
      },
      {
        id: "anan-imperial-rolls",
        name: "Imperial Rolls",
        description:
          "Tiger prawn, organic pork, delicate rice paper, signature peanut plum dipping sauce.",
        price: 14,
        image:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuDCjYIbzQJuQsQ7CVfaGSWPLzorG5HNgxn6LKUSr2AIyqFHvwWkHGHmWCO2lL0d4_349eo48wWLLPhHtyXOY8CACnRhRYQxs1WMFvo5mohxSRf78oKcmNOWysSOQspGzDN5imRFdu3llVJvXLfMPQx1YirAY5KJ67t1E0zUbUzuI_PVFcY4n9lpzXxx8odIOi9s6nni7JCMDTcK3D2K1tTJ8OZrnfOQuiKNArEqkcTvae0sqA6spNBSSh6TB3IFfxHY7EngP9jdeuA-",
      },
      {
        id: "anan-seabass",
        name: "Lemongrass Sea Bass",
        description:
          "Pan-seared local sea bass, lemongrass turmeric crust, dill, fermented rice vermicelli.",
        price: 34,
      },
    ],
  },
  {
    id: "pho-hoa-pasteur",
    name: "Pho Hoa Pasteur",
    description: "A legendary institution serving classic, comforting bowls.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAuUQEuWE6bJW1MjqK9kWAnyjU1Bx6AjpweXYHtaaFkV-8YmyEmKgQnTaOZunbrRR9eOVGonw6qNf6xMdC34OZppeVbvAE_aYQFuDH3Gd4omOt92Rd_UnEeX6NbXkPwqMt5Oob2PLo59t37HOtAb4HFHN_nxVpwffXwgohYrl-pxAhWBnASTOdDIQNyBoHt7QVgXsZltaN1zx8LhStSdBJBRk9o4_SsUeiHTalrNcCH4GoAnu9owYa2pcLtlLksbPJOsyFHNX-TuBto",
    rating: 4.7,
    priceLevel: "$",
    tags: ["Classic", "Street Food"],
    location: "District 3, Ho Chi Minh City",
    address: "260C Pasteur Street, D3",
    hours: "6:00 AM – 9:00 PM",
    menu: [
      {
        id: "pho-bo",
        name: "Pho Bo (Wagyu)",
        description: "Thin-sliced Wagyu, 24h bone broth, fresh basil.",
        price: 24,
        image:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuBytfScMeL1TIKMi57kJPeXlnxsCelshI3RKCVpUUX3MmFRqr5oO2850rvF_yrIjNWM3lkcIsbHPIlKQ1Z7keFXjZxtVBJVKrYzmXHvg7qLk4-M_rvkLHo6KNGtfdJUSn9_zBVG3s-KDNx57k-6rMDIIG0Fj0kuWPRJxvWZSGFv9Sl74oaAJoLa-0ofCN87WEJH_2iDZczoaDU-4k_rZg3MENPMdw88p7JlfKN22W7reonWObiFUJxfoDir4QJBMmuwha168cM3uzJH",
      },
      {
        id: "banh-mi",
        name: "Grilled Pork Banh Mi",
        description:
          "Lemongrass pork, house pate, pickled veg, chili mayo.",
        price: 14,
        image:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuCTC4VsgniB-j1KJ7iulYrwdUChVUm27V_B80Oj4SXwmxzuu0NsRFdc_rDrUZP9khohWAuRlcGlvWlYbNIhtVmwY9C6ruGf9Ngquuh2T9fZD0O7qm6ZLO9FPhFWyvc3jSYZJplNlMyGL7ab3p66kHoWIt7-zY2wVv4WQVEEhvBdB-sNx7TdPnY_U3ByD3_gJ28XdwUOWp4M-yY4jxprbd2dl3Rn7eOJdmSVX5jxwppLVDj3Ndp4R4Z_8aAqmEZTqUovipa2C_g3Mti8",
      },
    ],
  },
  {
    id: "hum-vegetarian",
    name: "Hum Vegetarian",
    description: "Tranquil ambiance and creative plant-based cuisine.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuApC_8nn86bAkwfqJR0F6aMUBSflBhha4GEBYMlgYAd_AyUKAVSoTxKrJQ0rohEoQupeRMxkGqEUu4f6hTW4qhh9VqZrYcEtpw5tTbh8f2u_xImoS41rbxqsJ-NPYBqp-pK2vCUw62zplXAUFX9ZfKcMGHroinQxqVcS5fv4KB77bRxsL1soyYV9BE6m604a7dMc2YzPUUEXu9Irer55BZL_M6O6pQBRjmv6M-Yn_z8ieWhttNZtAgPuJrB0A-miZPSn8ttMXDBxVrL",
    rating: 4.8,
    priceLevel: "$$",
    tags: ["Vegan-Friendly", "Gluten-free"],
    location: "District 3, Ho Chi Minh City",
    address: "32 Vo Van Tan Street, D3",
    hours: "10:00 AM – 10:00 PM",
    menu: [
      {
        id: "hum-garden-rolls",
        name: "Fresh Garden Rolls",
        description:
          "Seasonal vegetables, tofu, rice paper, house sesame dipping sauce.",
        price: 12,
      },
      {
        id: "hum-mushroom-pho",
        name: "Mushroom Pho",
        description:
          "Shiitake broth, king oyster mushrooms, glass noodles, fresh herbs.",
        price: 18,
      },
    ],
  },
  {
    id: "lotus-blossom",
    name: "The Lotus Blossom",
    description:
      "Experience the intersection of traditional Vietnamese flavors and modern culinary techniques in a meticulously designed, serene environment.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA8w-pjQGAtsB8JQfWFGi-7aMcg_4v1qBn691uEXJQVD7wQYUsdauMndilxCOG617u08dczUwJiD2YPSfrx28upRce846ZCUs-6qJ14ony3vdihPuaViBMUfhT3UIbiFfWbpzoLUG3aVGRP1naGpBF3zPect9r_Smytp4sG9dvwf_-tNE9JGp4kytvtS7Fk8ClxiGs6XHSerNB9Z-FYVQKRdkEPAYTgrwaHbQelm9I3N1yCGeO994v5THrxYFspI_zYowovpckLTz3z",
    rating: 4.9,
    priceLevel: "$$$",
    tags: ["Fine Dining", "Vietnamese Contemporary"],
    location: "District 1, Ho Chi Minh City",
    address: "12 Le Loi Street, D1",
    hours: "11:00 AM – 10:30 PM",
    menu: [
      {
        id: "lotus-wagyu-pho",
        name: "Wagyu Pho Consommé",
        description:
          "A5 Wagyu beef, 24-hour clarified bone broth, fresh heirloom basil, handmade rice noodles.",
        price: 28,
        image:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuDB-7zq8Lp4AhnMUEMcw2m16eoq4GEW-w5oYILTnwReUXMd-7c25tCOr2Gyid1Y7m5zygP84cwAl3k8djVlq_ZeqlNbllDoELm5rkcY0i00k-K1iwrCxflimoCeMoGdz4nFlY9eSMhSgJsFLr3RA3ydISWrv2-U_JQ4LgBa-ttCm8kAumG_GRZGQ7jUplDvJs0wON-S_JhPZPw9N0zYkSvos4AUQNPfv94y7tcM5CUjo8sULICiu6a86bBMO1xZw8bxn8CYfUEd3Y5S",
      },
      {
        id: "lotus-imperial-rolls",
        name: "Imperial Rolls",
        description:
          "Tiger prawn, organic pork, delicate rice paper, signature peanut plum dipping sauce.",
        price: 14,
        image:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuDCjYIbzQJuQsQ7CVfaGSWPLzorG5HNgxn6LKUSr2AIyqFHvwWkHGHmWCO2lL0d4_349eo48wWLLPhHtyXOY8CACnRhRYQxs1WMFvo5mohxSRf78oKcmNOWysSOQspGzDN5imRFdu3llVJvXLfMPQx1YirAY5KJ67t1E0zUbUzuI_PVFcY4n9lpzXxx8odIOi9s6nni7JCMDTcK3D2K1tTJ8OZrnfOQuiKNArEqkcTvae0sqA6spNBSSh6TB3IFfxHY7EngP9jdeuA-",
      },
      {
        id: "lotus-seabass",
        name: "Lemongrass Sea Bass",
        description:
          "Pan-seared local sea bass, lemongrass turmeric crust, dill, fermented rice vermicelli.",
        price: 34,
      },
    ],
  },
];

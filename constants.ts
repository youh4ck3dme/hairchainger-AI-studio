export const womensServices = [
    {
        categoryId: "womens_cut_styling",
        services: [
            { id: "womens_cut", price: 30.00 },
            { id: "blowdry_long", price: 30.00 },
            { id: "blowdry_medium", price: 20.00 },
            { id: "final_styling", price: 20.00 },
        ],
    },
    {
        categoryId: "womens_coloring",
        services: [
            { id: "color_cut_roots", price: 60.00 },
            { id: "color_roots", price: 45.00 },
            { id: "color_full", price: 70.00 },
            { id: "color_cut_full", price: 90.00 },
        ],
    },
    {
        categoryId: "womens_balayage_highlights",
        services: [
            { id: "balayage_full", price: 150.00 },
            { id: "balayage_retouch", price: 120.00 },
            { id: "highlights_roots", price: 120.00 },
            { id: "highlights_full", price: 150.00 },
        ],
    },
    {
        categoryId: "womens_bleaching_regeneration",
        services: [
            { id: "toner_cleansing", price: 100.00 },
            { id: "color_stripping", price: 160.00 },
            { id: "methamorphyc_quick", price: 35.00 },
            { id: "methamorphyc_exclusive", price: 50.00 },
            { id: "brazilian_keratin", price: 130.00 },
        ],
    },
    {
        categoryId: "womens_extensions_updos",
        services: [
            { id: "tape_in_application", price: 40.00 },
            { id: "tape_in_reapplication", price: 120.00 },
            { id: "braids", price: 30.00 },
            { id: "formal_updo", price: 40.00 },
        ],
    },
];

export const mensServices = [
     {
        categoryId: "mens_hair",
        services: [
            { id: "junior_cut", price: 15.00 },
            { id: "mens_cut", price: 19.00 },
        ],
    },
    {
        categoryId: "mens_beard_combos",
        services: [
            { id: "beard_trim", price: 12.00 },
            { id: "hair_beard_combo", price: 27.00 },
            { id: "mens_special_f", price: 40.00 },
            { id: "mens_special", price: 50.00 },
        ],
    },
    {
        categoryId: "mens_color",
        services: [
            { id: "perm", price: 40.00 },
            { id: "hair_lightening", price: 40.00 },
            { id: "beard_coloring", price: 10.00 },
            { id: "grey_blending", price: 10.00 },
        ],
    },
    {
        categoryId: "mens_addons",
        services: [
            { id: "nose_waxing", price: 5.00 },
            { id: "ear_waxing", price: 5.00 },
            { id: "ear_candles", price: 10.00 },
            { id: "peel_black_mask", price: 10.00 },
        ],
    },
];


export const inspirationPromptsData = [
  { 
    id: "gatsbyGlamour",
    titleId: "inspiration_gatsby_title",
    descriptionId: "inspiration_gatsby_desc",
    promptId: "inspiration_gatsby_prompt",
    image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-time-machine-gatsby.jpg',
  },
  { 
    id: "vikingWarrior",
    titleId: "inspiration_viking_title",
    descriptionId: "inspiration_viking_desc",
    promptId: "inspiration_viking_prompt",
    image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-time-machine-viking.jpg',
  },
  { 
    id: "cyberpunkNeon",
    titleId: "inspiration_cyberpunk_title",
    descriptionId: "inspiration_cyberpunk_desc",
    promptId: "inspiration_cyberpunk_prompt",
    image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-time-machine-cyberpunk.jpg',
  },
  { 
    id: "rockstarRebel",
    titleId: "inspiration_rockstar_title",
    descriptionId: "inspiration_rockstar_desc",
    promptId: "inspiration_rockstar_prompt",
    image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-time-machine-rockstar.jpg',
  },
];

export const alterEgoPromptsData = [
  { 
    id: "secretAgent",
    titleId: "inspiration_agent_title",
    descriptionId: "inspiration_agent_desc",
    promptId: "inspiration_agent_prompt",
    image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-alter-ego-agent.jpg',
  },
  { 
    id: "popDiva",
    titleId: "inspiration_popdiva_title",
    descriptionId: "inspiration_popdiva_desc",
    promptId: "inspiration_popdiva_prompt",
    image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-alter-ego-popdiva.jpg',
  },
  { 
    id: "romanticHeroine",
    titleId: "inspiration_romantic_title",
    descriptionId: "inspiration_romantic_desc",
    promptId: "inspiration_romantic_prompt",
    image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-alter-ego-romantic.jpg',
  },
  { 
    id: "fantasyElf",
    titleId: "inspiration_elf_title",
    descriptionId: "inspiration_elf_desc",
    promptId: "inspiration_elf_prompt",
    image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-alter-ego-elf.jpg',
  },
];

export const sosScenariosData = [
    {
        id: "frizzy",
        iconId: "sparkles",
        titleId: "vto_sos_frizzy_title",
        descriptionId: "vto_sos_frizzy_desc",
        promptId: "vto_sos_frizzy_prompt",
        relatedProductIds: ["prod_001"],
    },
    {
        id: "lifeless",
        iconId: "sun",
        titleId: "vto_sos_lifeless_title",
        descriptionId: "vto_sos_lifeless_desc",
        promptId: "vto_sos_lifeless_prompt",
        relatedProductIds: ["prod_002", "prod_003"],
    },
    {
        id: "badcut",
        iconId: "scissors",
        titleId: "vto_sos_badcut_title",
        descriptionId: "vto_sos_badcut_desc",
        promptId: "vto_sos_badcut_prompt",
        relatedProductIds: [],
    },
    {
        id: "damaged",
        iconId: "heart",
        titleId: "vto_sos_damaged_title",
        descriptionId: "vto_sos_damaged_desc",
        promptId: "vto_sos_damaged_prompt",
        relatedProductIds: ["prod_004"],
    },
];


export const blogPosts = [
    {
        id: "colors2025",
        image: "https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/blog-colors-2025.jpg",
    },
    {
        id: "classicReimagined",
        image: "https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/blog-classic-reimagined.jpg",
    },
    {
        id: "5steps",
        image: "https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/blog-5-steps.jpg",
    },
    {
        id: "goldHaircare",
        image: "https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/blog-gold-haircare.jpg",
    }
];

export const teamMembers = [
    {
        id: 'papi',
        name: 'Papi',
        titleId: 'title_owner_stylist',
        bioId: 'bio_papi',
        image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/team-member-papi.jpg',
    },
    {
        id: 'julia',
        name: 'Júlia',
        titleId: 'title_color_specialist',
        bioId: 'bio_julia',
        image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/team-member-julia.jpg',
    },
    {
        id: 'martin',
        name: 'Martin',
        titleId: 'title_junior_stylist',
        bioId: 'bio_martin',
        image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/team-member-martin.jpg',
    },
];

export const products = [
    {
        id: "prod_001",
        nameId: "product_serum_name",
        descriptionId: "product_serum_desc",
        price: 28.50,
        image: "https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/product-serum.jpg",
    },
    {
        id: "prod_002",
        nameId: "product_shampoo_name",
        descriptionId: "product_shampoo_desc",
        price: 22.00,
        image: "https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/product-shampoo.jpg",
    },
     {
        id: "prod_003",
        nameId: "product_mousse_name",
        descriptionId: "product_mousse_desc",
        price: 19.90,
        image: "https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/product-mousse.jpg",
    },
    {
        id: "prod_004",
        nameId: "product_conditioner_name",
        descriptionId: "product_conditioner_desc",
        price: 23.00,
        image: "https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/product-conditioner.jpg",
    },
];


/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */
export const whatWeDoCards = [
  {
    id: 1,
    iconId: "scissors",
    titleId: 'card_styling_title',
    subtitleId: 'card_styling_subtitle',
  },
  {
    id: 2,
    iconId: "palette",
    titleId: 'card_coloring_title',
    subtitleId: 'card_coloring_subtitle',
  },
  {
    id: 3,
    iconId: "swirl",
    titleId: 'card_updos_title',
    subtitleId: 'card_updos_subtitle',
  },
  {
    id: 4,
    iconId: "bar-chart",
    titleId: 'card_analysis_title',
    subtitleId: 'card_analysis_subtitle',
  },
  {
    id: 5,
    iconId: "calendar",
    titleId: 'card_booking_title',
    subtitleId: 'card_booking_subtitle',
  },
  {
    id: 6,
    iconId: "wand",
    titleId: 'card_virtual_try_on_title',
    subtitleId: 'card_virtual_try_on_subtitle',
  },
];

// New data for the PAPI HAIRCHANGER mode
export const hairchangerStyles = [
  // Women
  { id: 'w_long_straight', name: 'Long Straight', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Long_Straight.jpg' },
  { id: 'w_bobcut', name: 'Bobcut', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Bobcut.jpg' },
  { id: 'w_curtain_wavy', name: 'Curtain Wavy', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Curtain_Wavy.jpg' },
  { id: 'w_messy_bun', name: 'Messy Bun', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Messy_Bun.jpg' },
  { id: 'w_two_braids', name: 'Two Braids', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Two_Braids.jpg' },
  { id: 'w_loose_waves', name: 'Loose Waves', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Loose_Waves.jpg' },
  { id: 'w_side_bob', name: 'Side Bob', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Side_Bob.jpg' },
  { id: 'w_short_bob', name: 'Short Bob', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Short_Bob.jpg' },
  { id: 'w_top_bun', name: 'Top Bun', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Top_Bun.jpg' },
  { id: 'w_space_buns', name: 'Space Buns', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Space_Buns.jpg' },
  { id: 'w_wolf_cut_long', name: 'Wolf Cut Long', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Wolf_Cut_Long.jpg' },
  { id: 'w_beachy', name: 'Beachy', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Beachy.jpg' },
  { id: 'w_bobcut_wavy', name: 'Bobcut Wavy', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Bobcut_Wavy.jpg' },
  { id: 'w_medium_straight', name: 'Medium Straight', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Medium_Straight.jpg' },
  { id: 'w_afro', name: 'Afro', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Afro.jpg' },
  { id: 'w_bobcut_curly', name: 'Bobcut Curly', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Bobcut_Curly.jpg' },
  { id: 'w_gentle_waves', name: 'Gentle Waves', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Gentle_Waves.jpg' },
  { id: 'w_combover_female', name: 'Combover', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Combover.jpg' },
  { id: 'w_curly_bob', name: 'Curly Bob', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Curly_Bob.jpg' },
  { id: 'w_long_wavy', name: 'Long Wavy', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Long_Wavy_Female.jpg' },
  { id: 'w_pixie', name: 'Pixie', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Pixie.jpg' },
  // Men
  { id: 'm_wave_brunette', name: 'Wave Brunette', category: 'men', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Wave_Brunette.jpg' },
  { id: 'm_dark_wooly_curls', name: 'Dark Wooly Curls', category: 'men', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Dark_Wooly_Curls.jpg' },
  { id: 'm_blended_blonde_hair', name: 'Blended Blonde Hair', category: 'men', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Blended_Blonde_Hair.jpg' },
  { id: 'm_crewcut_purple', name: 'Crewcut Purple', category: 'men', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Crewcut_Purple.jpg' },
  { id: 'm_long_wavy_blonde', name: 'Long Wavy Blonde', category: 'men', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Long_Wavy_Blonde.jpg' },
  { id: 'm_long_straight_black', name: 'Long Straight Black', category: 'men', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Long_Straight_Black.jpg' },
  { id: 'm_parted_bangs', name: 'Parted Bangs', category: 'men', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Parted_Bangs.jpg' },
  { id: 'm_pixie_pink', name: 'Pixie Pink', category: 'men', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Pixie_Pink.jpg' },
  { id: 'm_bald', name: 'Bald', category: 'men', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Bald.jpg' },
  { id: 'm_buzzcut', name: 'Buzzcut', category: 'men', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Buzzcut.jpg' },
  { id: 'm_bowlcut', name: 'Bowlcut', category: 'men', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Bowlcut.jpg' },
  { id: 'm_short_curly', name: 'Short Curly', category: 'men', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Short_Curly.jpg' },
  { id: 'm_curtain', name: 'Curtain', category: 'men', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Curtain.jpg' },
  { id: 'm_crewcut', name: 'Crewcut', category: 'men', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Crewcut.jpg' },
  { id: 'm_long_wavy', name: 'Long Wavy', category: 'men', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Long_Wavy_Male.jpg' },
];
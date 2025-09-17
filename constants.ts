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


export const hairstylesData = [
  { 
    id: "platinumBlonde",
    prompt: "Change the person's hair to a stylish platinum blonde color.",
    image: 'data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTAwIDEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2YwZTZmMiIvPjwvc3ZnPg==',
  },
  { 
    id: "fieryRed",
    prompt: "Give the person in the image vibrant, fiery red hair.",
    image: 'data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTAwIDEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImciIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBzdG9wLWNvbG9yPSIjZmY0NTAwIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZmY4YzAwIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIGZpbGw9InVybCgjZykiLz48L3N2Zz4=',
  },
  { 
    id: "modernBob",
    prompt: "Give the person a chic, modern bob haircut.",
    image: 'data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTAwIDEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBmaWxsPSIjNmQ0YzQxIiBkPSJNMjAsMjAgQzMwLDEwIDcwLDEwIDgwLDIwIEw4NSw4MCBDNzAsODUgMzAsODUgMTUsODAgWiIvPjwvc3ZnPg==',
  },
  { 
    id: "longCurls",
    prompt: "Transform the person's hair into long, flowing curls.",
    image: 'data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTAwIDEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBzdHJva2U9IiNhMTg4N2YiIHN0cm9rZS13aWR0aD0iNCIgZmlsbD0ibm9uZSIgZD0iTTI1LDEwIEMxNSwzMCAzNSw1MCAyNSw3MCBTMTEsOTAgMjUsOTAgTTUwLDEwIEM0MCwzMCA2MCw1MCA1MCw3MCBTNDAsOTAgNTAsOTAgTTc1LDEwIEM2NSwzMCA4NSw1MCA3NSw3MCBTNjUsOTAgNzUsOTAiLz48L3N2Zz4=',
  },
  {
    id: "longBeachWaves",
    prompt: "Transform the person's hair into long, flowing beach waves, keeping their original hair color.",
    image: 'data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTAwIDEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBzdHJva2U9IiNhMTg4N2YiIHN0cm9rZS13aWR0aD0iNSIgZmlsbD0ibm9uZSIgZD0iTTIwLDIwIFEgNDAsMTAgNjAsMjAgVCAxMDAsMjAiIC8+PHBhdGggc3Ryb2tlPSIjYTE4ODdmIiBzdHJva2Utd2lkdGg9IjUiIGZpbGw9Im5vbmUiIGQ9Ik0yMCw0MCBRIDQwLDMwIDYwLDQwIFQgMTAwLDQwIiAvPjxwYXRoIHN0cm9rZT0iI2ExODg3ZiIgc3Ryb2tlLXdpZHRoPSI1IiBmaWxsPSJub25lIiBkPSJNMjAsNjAgUSA0MCw1MCA2MCw2MCBUIDEwMCw2MCIgLz48cGF0aCBzdHJva2U9IiNhMTg4N2YiIHN0cm9rZS13aWR0aD0iNSIgZmlsbD0ibm9uZSIgZD0iTTIwLDgwIFEgNDAsNzAgNjAsODAgVCAxMDAsODAiIC8+PC9zdmc+Cg==',
  },
  { 
    id: "braids",
    prompt: "Give the person in the image stylish braids.",
    image: 'data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTAwIDEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBzdHJva2U9IiM2ZDRjNDEiIHN0cm9rZS13aWR0aD0iOCIgZmlsbD0ibm9uZSIgZD0iTTI1LDEwIEMyMCw0MCAzMCw3MCAyNSw5MCBNNTAsMTAgQzQ1LDQwIDU1LDcwIDUwLDkwIE03NSwxMCBDNzAsNDAgODAsNzAgNzUsOTAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjwvc3ZnPg==',
  },
  { 
    id: "pastelPink",
    prompt: "Change the person's hair color to a trendy pastel pink.",
    image: 'data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTAwIDEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2ZmYzBjYiIvPjwvc3ZnPg==',
  },
  { 
    id: "silverUndercut",
    prompt: "Give the person a cool, modern silver undercut hairstyle.",
    image: 'data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTAwIDEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBmaWxsPSIjYzBjMGMwIiBkPSJNMjAsMjAgQzMwLDEwIDcwLDEwIDgwLDIwIEw4MCw1MCAyMCw1MCBaIi8+PHBhdGggZmlsbD0iIzgwODA4MCIgZD0iTTIwLDUwIEw4MCw1MCBMODUsODAgQzcwLDg1IDMwLDg1IDE1LDgwIFoiLz48L3N2Zz4=',
  },
  { 
    id: "platinumBobSpecial",
    prompt: "Give the person a stylish and sharp platinum blonde bob haircut (mikado style).",
    image: 'data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTAwIDEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBmaWxsPSIjZjBlNmYyIiBkPSJNMjAsMjAgQzMwLDEwIDcwLDEwIDgwLDIwIEw4NSw4MCBDNzAsODUgMzAsODUgMTUsODAgWiIvPjwvc3ZnPg==',
  },
];

export const blogPosts = [
    {
        id: "colors2025",
    },
    {
        id: "classicReimagined",
    },
    {
        id: "5steps",
    }
];

export const teamMembers = [
    {
        id: 'papi',
        name: 'Papi',
        titleId: 'title_owner_stylist',
        bioId: 'bio_papi',
        image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjUwMCIgdmlld0JveD0iMCAwIDQwMCA1MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjQwMCIgaGVpZ2h0PSI1MDAiIGZpbGw9IiMzMzMiLz48L3N2Zz4=',
    },
    {
        id: 'julia',
        name: 'Júlia',
        titleId: 'title_color_specialist',
        bioId: 'bio_julia',
        image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjUwMCIgdmlld0JveD0iMCAwIDQwMCA1MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjQwMCIgaGVpZ2h0PSI1MDAiIGZpbGw9IiM4ODgiLz48L3N2Zz4=',
    },
    {
        id: 'martin',
        name: 'Martin',
        titleId: 'title_junior_stylist',
        bioId: 'bio_martin',
        image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjUwMCIgdmlld0JveD0iMCAwIDQwMCA1MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjQwMCIgaGVpZ2h0PSI1MDAiIGZpbGw9IiNjY2MiLz48L3N2Zz4=',
    },
];
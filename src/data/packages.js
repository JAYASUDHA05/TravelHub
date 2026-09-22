const packages = [
  // =========================
  // GT HOLIDAYS
  // =========================

  {
    id: 1,
    destination: "Ooty",
    agency: "GT Holidays",
    title: "Ooty Family Tour",
    duration: "4 Days / 3 Nights",
    price: 12999,
    rating: 4.8,
    hotel: "4 Star Hotel",
    meals: "Breakfast",
    transport: "AC Car",
    pickup: "Chennai",
    drop: "Chennai",
    inclusions: [
      "Hotel accommodation",
      "Daily breakfast",
      "AC transportation",
      "Ooty sightseeing"
    ],
    exclusions: [
      "Personal expenses",
      "Entry tickets",
      "Lunch and dinner"
    ],
    itinerary: [
      "Day 1 - Chennai to Ooty",
      "Day 2 - Ooty sightseeing",
      "Day 3 - Coonoor sightseeing",
      "Day 4 - Ooty to Chennai"
    ]
  },

  {
    id: 2,
    destination: "Kodaikanal",
    agency: "GT Holidays",
    title: "Kodaikanal Holiday Package",
    duration: "3 Days / 2 Nights",
    price: 10999,
    rating: 4.7,
    hotel: "4 Star Hotel",
    meals: "Breakfast",
    transport: "AC Car",
    pickup: "Chennai",
    drop: "Chennai",
    inclusions: [
      "Hotel accommodation",
      "Breakfast",
      "Local sightseeing",
      "AC transportation"
    ],
    exclusions: [
      "Personal expenses",
      "Entry fees",
      "Lunch and dinner"
    ],
    itinerary: [
      "Day 1 - Chennai to Kodaikanal",
      "Day 2 - Kodaikanal sightseeing",
      "Day 3 - Return to Chennai"
    ]
  },

  // =========================
  // VETRI TOURS
  // =========================

  {
    id: 3,
    destination: "Ooty",
    agency: "Vetri Tours N Travels",
    title: "Ooty Budget Tour",
    duration: "4 Days / 3 Nights",
    price: 11999,
    rating: 4.6,
    hotel: "3 Star Hotel",
    meals: "Breakfast",
    transport: "AC Bus",
    pickup: "Chennai",
    drop: "Chennai",
    inclusions: [
      "Hotel accommodation",
      "Breakfast",
      "AC transportation",
      "Sightseeing"
    ],
    exclusions: [
      "Personal expenses",
      "Entry tickets",
      "Additional activities"
    ],
    itinerary: [
      "Day 1 - Chennai to Ooty",
      "Day 2 - Ooty sightseeing",
      "Day 3 - Coonoor sightseeing",
      "Day 4 - Return to Chennai"
    ]
  },

  {
    id: 4,
    destination: "Kanyakumari",
    agency: "Vetri Tours N Travels",
    title: "Kanyakumari Family Tour",
    duration: "3 Days / 2 Nights",
    price: 8999,
    rating: 4.5,
    hotel: "3 Star Hotel",
    meals: "Breakfast",
    transport: "AC Bus",
    pickup: "Chennai",
    drop: "Chennai",
    inclusions: [
      "Hotel accommodation",
      "Breakfast",
      "Transportation",
      "Sightseeing"
    ],
    exclusions: [
      "Personal expenses",
      "Entry tickets",
      "Boat charges"
    ],
    itinerary: [
      "Day 1 - Chennai to Kanyakumari",
      "Day 2 - Kanyakumari sightseeing",
      "Day 3 - Return to Chennai"
    ]
  },

  // =========================
  // ASPIRE HOLIDAYS
  // =========================

  {
    id: 5,
    destination: "Ooty",
    agency: "Aspire Holidays",
    title: "Ooty Premium Tour",
    duration: "5 Days / 4 Nights",
    price: 13999,
    rating: 4.9,
    hotel: "4 Star Deluxe Hotel",
    meals: "Breakfast + Dinner",
    transport: "AC Tempo Traveller",
    pickup: "Chennai",
    drop: "Chennai",
    inclusions: [
      "Premium hotel accommodation",
      "Breakfast and dinner",
      "AC transportation",
      "Complete sightseeing",
      "Tour assistance"
    ],
    exclusions: [
      "Personal expenses",
      "Entry fees",
      "Travel insurance"
    ],
    itinerary: [
      "Day 1 - Chennai to Ooty",
      "Day 2 - Ooty sightseeing",
      "Day 3 - Coonoor sightseeing",
      "Day 4 - Avalanche and Emerald Lake",
      "Day 5 - Return to Chennai"
    ]
  },

  {
    id: 6,
    destination: "Pondicherry",
    agency: "Aspire Holidays",
    title: "Pondicherry Weekend Tour",
    duration: "3 Days / 2 Nights",
    price: 8499,
    rating: 4.7,
    hotel: "4 Star Hotel",
    meals: "Breakfast",
    transport: "AC Car",
    pickup: "Chennai",
    drop: "Chennai",
    inclusions: [
      "Hotel accommodation",
      "Breakfast",
      "Local sightseeing",
      "AC transportation"
    ],
    exclusions: [
      "Personal expenses",
      "Entry tickets",
      "Lunch and dinner"
    ],
    itinerary: [
      "Day 1 - Chennai to Pondicherry",
      "Day 2 - Pondicherry sightseeing",
      "Day 3 - Return to Chennai"
    ]
  },

  // =========================
  // VAIGAI WINGS
  // =========================

  {
    id: 7,
    destination: "Madurai",
    agency: "Vaigai Wings",
    title: "Madurai Heritage Tour",
    duration: "3 Days / 2 Nights",
    price: 7999,
    rating: 4.6,
    hotel: "3 Star Hotel",
    meals: "Breakfast",
    transport: "AC Car",
    pickup: "Chennai",
    drop: "Chennai",
    inclusions: [
      "Hotel accommodation",
      "Breakfast",
      "Local transportation",
      "Sightseeing"
    ],
    exclusions: [
      "Personal expenses",
      "Entry tickets",
      "Additional activities"
    ],
    itinerary: [
      "Day 1 - Chennai to Madurai",
      "Day 2 - Madurai sightseeing",
      "Day 3 - Return to Chennai"
    ]
  },

  {
    id: 8,
    destination: "Rameswaram",
    agency: "Vaigai Wings",
    title: "Rameswaram Spiritual Tour",
    duration: "3 Days / 2 Nights",
    price: 8499,
    rating: 4.6,
    hotel: "3 Star Hotel",
    meals: "Breakfast",
    transport: "AC Car",
    pickup: "Chennai",
    drop: "Chennai",
    inclusions: [
      "Hotel accommodation",
      "Breakfast",
      "Transportation",
      "Local sightseeing"
    ],
    exclusions: [
      "Personal expenses",
      "Entry fees",
      "Special activities"
    ],
    itinerary: [
      "Day 1 - Chennai to Rameswaram",
      "Day 2 - Rameswaram sightseeing",
      "Day 3 - Return to Chennai"
    ]
  },

  // =========================
  // TAMIZHAN TRAILS
  // =========================

  {
    id: 9,
    destination: "Kodaikanal",
    agency: "Tamizhan Trails",
    title: "Kodaikanal Nature Escape",
    duration: "3 Days / 2 Nights",
    price: 9999,
    rating: 4.9,
    hotel: "4 Star Hotel",
    meals: "Breakfast + Dinner",
    transport: "AC Car",
    pickup: "Chennai",
    drop: "Chennai",
    inclusions: [
      "Hotel accommodation",
      "Breakfast and dinner",
      "AC transportation",
      "Sightseeing"
    ],
    exclusions: [
      "Personal expenses",
      "Entry tickets",
      "Travel insurance"
    ],
    itinerary: [
      "Day 1 - Chennai to Kodaikanal",
      "Day 2 - Kodaikanal sightseeing",
      "Day 3 - Return to Chennai"
    ]
  },

  {
    id: 10,
    destination: "Kanyakumari",
    agency: "Tamizhan Trails",
    title: "Madurai Rameswaram Kanyakumari Tour",
    duration: "5 Days / 4 Nights",
    price: 14999,
    rating: 4.9,
    hotel: "4 Star Hotel",
    meals: "Breakfast",
    transport: "AC Car",
    pickup: "Chennai",
    drop: "Chennai",
    inclusions: [
      "Hotel accommodation",
      "Daily breakfast",
      "AC transportation",
      "Sightseeing",
      "Tour assistance"
    ],
    exclusions: [
      "Personal expenses",
      "Entry tickets",
      "Lunch and dinner"
    ],
    itinerary: [
      "Day 1 - Chennai to Madurai",
      "Day 2 - Madurai to Rameswaram",
      "Day 3 - Rameswaram sightseeing",
      "Day 4 - Rameswaram to Kanyakumari",
      "Day 5 - Return to Chennai"
    ]
  },

  // =========================
  // COMPARISON DESTINATIONS
  // =========================

  {
    id: 11,
    destination: "Goa",
    agency: "GT Holidays",
    title: "Goa Beach Escape",
    duration: "4 Days / 3 Nights",
    price: 10999,
    rating: 4.8,
    hotel: "4 Star Hotel",
    meals: "Breakfast + Dinner",
    transport: "AC Car",
    pickup: "Chennai",
    drop: "Chennai",
    inclusions: ["Hotel accommodation", "Breakfast and dinner", "AC transportation", "North Goa sightseeing", "South Goa sightseeing"],
    exclusions: ["Personal expenses", "Entry tickets", "Water sports"],
    itinerary: ["Day 1 - Chennai to Goa", "Day 2 - North Goa sightseeing", "Day 3 - South Goa sightseeing", "Day 4 - Return to Chennai"],
  },
  {
    id: 12,
    destination: "Goa",
    agency: "Southern Trails Holidays",
    title: "Goa Coastal Holiday",
    duration: "4 Days / 3 Nights",
    price: 9999,
    rating: 4.7,
    hotel: "4 Star Hotel",
    meals: "Breakfast",
    transport: "AC Tempo Traveller",
    pickup: "Chennai",
    drop: "Chennai",
    inclusions: ["Hotel accommodation", "Daily breakfast", "AC transportation", "Beach sightseeing", "Tour assistance"],
    exclusions: ["Personal expenses", "Entry fees", "Water sports"],
    itinerary: ["Day 1 - Chennai to Goa", "Day 2 - Beach sightseeing", "Day 3 - Panaji and South Goa", "Day 4 - Return to Chennai"],
  },
  {
    id: 13,
    destination: "Goa",
    agency: "WanderNest Travels",
    title: "Goa Premium Getaway",
    duration: "5 Days / 4 Nights",
    price: 12999,
    rating: 4.9,
    hotel: "4 Star Deluxe Hotel",
    meals: "Breakfast + Dinner",
    transport: "AC Car",
    pickup: "Chennai",
    drop: "Chennai",
    inclusions: ["Deluxe hotel accommodation", "Breakfast and dinner", "AC transportation", "Full sightseeing", "Tour assistance"],
    exclusions: ["Personal expenses", "Entry tickets", "Adventure activities"],
    itinerary: ["Day 1 - Arrival in Goa", "Day 2 - North Goa", "Day 3 - South Goa", "Day 4 - Leisure and beaches", "Day 5 - Return to Chennai"],
  },
  {
    id: 14,
    destination: "Kerala",
    agency: "GT Holidays",
    title: "Kerala Backwater Escape",
    duration: "5 Days / 4 Nights",
    price: 14999,
    rating: 4.8,
    hotel: "4 Star Hotel",
    meals: "Breakfast",
    transport: "AC Car",
    pickup: "Chennai",
    drop: "Chennai",
    inclusions: ["Hotel accommodation", "Daily breakfast", "AC transportation", "Munnar sightseeing", "Alleppey sightseeing"],
    exclusions: ["Personal expenses", "Entry tickets", "Boat upgrade"],
    itinerary: ["Day 1 - Chennai to Munnar", "Day 2 - Munnar sightseeing", "Day 3 - Munnar to Alleppey", "Day 4 - Alleppey backwaters", "Day 5 - Return to Chennai"],
  },
  {
    id: 15,
    destination: "Kerala",
    agency: "Aspire Holidays",
    title: "Kerala Family Premium",
    duration: "5 Days / 4 Nights",
    price: 15499,
    rating: 4.9,
    hotel: "4 Star Deluxe Hotel",
    meals: "Breakfast + Dinner",
    transport: "AC Tempo Traveller",
    pickup: "Chennai",
    drop: "Chennai",
    inclusions: ["Deluxe accommodation", "Breakfast and dinner", "AC transportation", "Munnar sightseeing", "Alleppey sightseeing", "Tour assistance"],
    exclusions: ["Personal expenses", "Entry tickets", "Optional activities"],
    itinerary: ["Day 1 - Chennai to Munnar", "Day 2 - Munnar sightseeing", "Day 3 - Munnar to Thekkady", "Day 4 - Alleppey backwaters", "Day 5 - Return to Chennai"],
  },
  {
    id: 16,
    destination: "Kerala",
    agency: "WanderNest Travels",
    title: "Kerala Nature Discovery",
    duration: "5 Days / 4 Nights",
    price: 13999,
    rating: 4.8,
    hotel: "4 Star Hotel",
    meals: "Breakfast + Dinner",
    transport: "AC Car",
    pickup: "Chennai",
    drop: "Chennai",
    inclusions: ["Hotel accommodation", "Breakfast and dinner", "AC transportation", "Nature sightseeing", "Tour assistance"],
    exclusions: ["Personal expenses", "Entry fees", "Optional boating"],
    itinerary: ["Day 1 - Chennai to Munnar", "Day 2 - Munnar", "Day 3 - Thekkady", "Day 4 - Alleppey", "Day 5 - Return to Chennai"],
  },
  {
    id: 17,
    destination: "Manali",
    agency: "GT Holidays",
    title: "Manali Mountain Escape",
    duration: "5 Days / 4 Nights",
    price: 16999,
    rating: 4.8,
    hotel: "4 Star Hotel",
    meals: "Breakfast + Dinner",
    transport: "AC Car",
    pickup: "Delhi",
    drop: "Delhi",
    inclusions: ["Hotel accommodation", "Breakfast and dinner", "AC transportation", "Manali sightseeing", "Solang Valley visit"],
    exclusions: ["Personal expenses", "Adventure activities", "Entry tickets"],
    itinerary: ["Day 1 - Delhi to Manali", "Day 2 - Manali sightseeing", "Day 3 - Solang Valley", "Day 4 - Local sightseeing", "Day 5 - Return to Delhi"],
  },
  {
    id: 18,
    destination: "Manali",
    agency: "Southern Trails Holidays",
    title: "Manali Adventure Tour",
    duration: "5 Days / 4 Nights",
    price: 15999,
    rating: 4.7,
    hotel: "4 Star Hotel",
    meals: "Breakfast",
    transport: "AC Tempo Traveller",
    pickup: "Delhi",
    drop: "Delhi",
    inclusions: ["Hotel accommodation", "Breakfast", "AC transportation", "Mountain sightseeing", "Tour assistance"],
    exclusions: ["Personal expenses", "Adventure activities", "Entry tickets"],
    itinerary: ["Day 1 - Delhi to Manali", "Day 2 - Manali", "Day 3 - Solang Valley", "Day 4 - Old Manali", "Day 5 - Return to Delhi"],
  },
  {
    id: 19,
    destination: "Manali",
    agency: "WanderNest Travels",
    title: "Manali Premium Snow Holiday",
    duration: "6 Days / 5 Nights",
    price: 18499,
    rating: 4.9,
    hotel: "4 Star Deluxe Hotel",
    meals: "Breakfast + Dinner",
    transport: "AC Car",
    pickup: "Delhi",
    drop: "Delhi",
    inclusions: ["Deluxe hotel accommodation", "Breakfast and dinner", "AC transportation", "Snow sightseeing", "Tour assistance"],
    exclusions: ["Personal expenses", "Adventure activities", "Entry tickets"],
    itinerary: ["Day 1 - Delhi to Manali", "Day 2 - Manali sightseeing", "Day 3 - Solang Valley", "Day 4 - Kasol excursion", "Day 5 - Local sightseeing", "Day 6 - Return to Delhi"],
  },
  {
    id: 20,
    destination: "Kanyakumari",
    agency: "Vetri Tours N Travels",
    title: "Kanyakumari Coastal Tour",
    duration: "3 Days / 2 Nights",
    price: 8999,
    rating: 4.5,
    hotel: "3 Star Hotel",
    meals: "Breakfast",
    transport: "AC Bus",
    pickup: "Chennai",
    drop: "Chennai",
    inclusions: ["Hotel accommodation", "Breakfast", "AC transportation", "Sightseeing", "Local assistance"],
    exclusions: ["Personal expenses", "Entry tickets", "Boat charges"],
    itinerary: ["Day 1 - Chennai to Kanyakumari", "Day 2 - Kanyakumari sightseeing", "Day 3 - Return to Chennai"],
  },
  {
    id: 21,
    destination: "Kanyakumari",
    agency: "Tamizhan Trails",
    title: "Kanyakumari Heritage Escape",
    duration: "4 Days / 3 Nights",
    price: 10999,
    rating: 4.9,
    hotel: "4 Star Hotel",
    meals: "Breakfast + Dinner",
    transport: "AC Car",
    pickup: "Chennai",
    drop: "Chennai",
    inclusions: ["Hotel accommodation", "Breakfast and dinner", "AC transportation", "Temple and beach sightseeing", "Tour assistance"],
    exclusions: ["Personal expenses", "Entry tickets", "Boat charges"],
    itinerary: ["Day 1 - Chennai to Kanyakumari", "Day 2 - Sunrise and local sightseeing", "Day 3 - Nearby heritage attractions", "Day 4 - Return to Chennai"],
  },
  {
    id: 22,
    destination: "Kanyakumari",
    agency: "Southern Trails Holidays",
    title: "Kanyakumari Family Holiday",
    duration: "3 Days / 2 Nights",
    price: 9499,
    rating: 4.7,
    hotel: "4 Star Hotel",
    meals: "Breakfast",
    transport: "AC Car",
    pickup: "Chennai",
    drop: "Chennai",
    inclusions: ["Hotel accommodation", "Breakfast", "AC transportation", "Sightseeing", "Family tour assistance"],
    exclusions: ["Personal expenses", "Entry tickets", "Boat charges"],
    itinerary: ["Day 1 - Chennai to Kanyakumari", "Day 2 - Kanyakumari sightseeing", "Day 3 - Return to Chennai"],
  },
  {
    id: 23,
    destination: "Dandeli",
    agency: "Southern Trails Holidays",
    title: "Dandeli Wildlife Adventure",
    duration: "4 Days / 3 Nights",
    price: 10499,
    rating: 4.7,
    hotel: "3 Star Resort",
    meals: "Breakfast + Dinner",
    transport: "AC Car",
    pickup: "Hubballi",
    drop: "Hubballi",
    inclusions: ["Resort accommodation", "Breakfast and dinner", "AC transportation", "Wildlife sightseeing", "Nature activities"],
    exclusions: ["Personal expenses", "Adventure activity charges", "Entry fees"],
    itinerary: ["Day 1 - Hubballi to Dandeli", "Day 2 - Wildlife and river activities", "Day 3 - Nature sightseeing", "Day 4 - Return to Hubballi"],
  },
  {
    id: 24,
    destination: "Dandeli",
    agency: "WanderNest Travels",
    title: "Dandeli Nature Escape",
    duration: "4 Days / 3 Nights",
    price: 11499,
    rating: 4.9,
    hotel: "4 Star Resort",
    meals: "Breakfast + Dinner",
    transport: "AC Car",
    pickup: "Hubballi",
    drop: "Hubballi",
    inclusions: ["Resort accommodation", "Breakfast and dinner", "AC transportation", "Nature sightseeing", "Tour assistance"],
    exclusions: ["Personal expenses", "Adventure activities", "Entry fees"],
    itinerary: ["Day 1 - Hubballi to Dandeli", "Day 2 - Wildlife experience", "Day 3 - River and forest activities", "Day 4 - Return to Hubballi"],
  },
  {
    id: 25,
    destination: "Dandeli",
    agency: "GT Holidays",
    title: "Dandeli Premium Wildlife Tour",
    duration: "5 Days / 4 Nights",
    price: 12999,
    rating: 4.8,
    hotel: "4 Star Resort",
    meals: "Breakfast + Dinner",
    transport: "AC Tempo Traveller",
    pickup: "Hubballi",
    drop: "Hubballi",
    inclusions: ["Premium resort accommodation", "Breakfast and dinner", "AC transportation", "Wildlife sightseeing", "Nature activities", "Tour assistance"],
    exclusions: ["Personal expenses", "Adventure activities", "Entry fees"],
    itinerary: ["Day 1 - Hubballi to Dandeli", "Day 2 - Wildlife sightseeing", "Day 3 - River activities", "Day 4 - Forest exploration", "Day 5 - Return to Hubballi"],
  },

];

export default packages;
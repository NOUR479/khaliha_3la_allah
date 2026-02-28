import { Place } from '../types';

export const MOCK_PLACES: Record<string, Place> = {
  // LOW BUDGET
  medina: {
    id: 'medina',
    name: 'Medina of Tunis',
    description: 'The historic heart of Tunis, a UNESCO World Heritage site filled with narrow streets, mosques, and vibrant souks. Free to walk around.',
    imageUrl: 'https://images.unsplash.com/photo-1598013585351-78153315a683?q=80&w=800&auto=format&fit=crop',
    budgetLevel: 'Low',
    category: 'Activity',
    region: 'Tunis'
  },
  safsaf: {
    id: 'safsaf',
    name: 'Café des Nattes & Saf Saf',
    description: 'Iconic traditional cafes in Sidi Bou Said and La Marsa offering cheap mint tea and local street food like brik.',
    imageUrl: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=800&auto=format&fit=crop',
    budgetLevel: 'Low',
    category: 'Food',
    region: 'La Marsa'
  },
  marsabeach: {
    id: 'marsabeach',
    name: 'La Marsa Public Beach',
    description: 'A beautiful, free public beach perfect for a morning stroll or a quick swim.',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop',
    budgetLevel: 'Low',
    category: 'Activity',
    region: 'La Marsa'
  },
  fricassee_stand: {
    id: 'fricassee_stand',
    name: 'Local Fricassee Stand',
    description: 'Grab a quick, delicious, and incredibly cheap traditional Tunisian fricassee sandwich on the go.',
    imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800&auto=format&fit=crop',
    budgetLevel: 'Low',
    category: 'Food',
    region: 'Tunis'
  },
  belvedere: {
    id: 'belvedere',
    name: 'Belvedere Park',
    description: 'The largest park in Tunis, offering a quiet escape from the city with free entry and beautiful walking trails.',
    imageUrl: 'https://images.unsplash.com/photo-1584345645391-76037a3641d4?q=80&w=800&auto=format&fit=crop',
    budgetLevel: 'Low',
    category: 'Activity',
    region: 'Tunis'
  },
  tgm_train: {
    id: 'tgm_train',
    name: 'TGM Scenic Train Ride',
    description: 'A very cheap train ride connecting Tunis to Carthage, Sidi Bou Said, and La Marsa with scenic views of the lake.',
    imageUrl: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?q=80&w=800&auto=format&fit=crop',
    budgetLevel: 'Low',
    category: 'Transport',
    region: 'Carthage'
  },
  byrsa_hill: {
    id: 'byrsa_hill',
    name: 'Byrsa Hill Viewpoint',
    description: 'A free viewpoint offering panoramic views of Carthage and the Gulf of Tunis.',
    imageUrl: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=800&auto=format&fit=crop',
    budgetLevel: 'Low',
    category: 'Activity',
    region: 'Carthage'
  },
  bambalouni: {
    id: 'bambalouni',
    name: 'Sidi Bou Said Bambalouni',
    description: 'Famous cheap Tunisian sweet donut sold in the streets of Sidi Bou Said.',
    imageUrl: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=800&auto=format&fit=crop',
    budgetLevel: 'Low',
    category: 'Food',
    region: 'Sidi Bou Said'
  },

  // MEDIUM BUDGET
  bardo: {
    id: 'bardo',
    name: 'Bardo National Museum',
    description: 'A museum of antiquities located in Tunis, renowned for its extensive collection of Roman mosaics. Moderate entry fee.',
    imageUrl: 'https://images.unsplash.com/photo-1599930113854-d6d7fd521f10?q=80&w=800&auto=format&fit=crop',
    budgetLevel: 'Medium',
    category: 'Activity',
    region: 'Tunis'
  },
  carthage: {
    id: 'carthage',
    name: 'Carthage Archaeological Site',
    description: 'The center of the ancient Carthaginian Empire, featuring ruins of baths, villas, and sanctuaries. Standard ticket covers multiple sites.',
    imageUrl: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=800&auto=format&fit=crop',
    budgetLevel: 'Medium',
    category: 'Activity',
    region: 'Carthage'
  },
  eljem: {
    id: 'eljem',
    name: 'El Jem Amphitheatre',
    description: 'One of the largest and best-preserved Roman amphitheatres in the world, located in El Djem.',
    imageUrl: 'https://images.unsplash.com/photo-1583259343350-13f80c65b160?q=80&w=800&auto=format&fit=crop',
    budgetLevel: 'Medium',
    category: 'Activity',
    region: 'El Jem'
  },
  goulette_seafood: {
    id: 'goulette_seafood',
    name: 'La Goulette Seafood Restaurants',
    description: 'A lively avenue filled with mid-range seafood restaurants offering fresh daily catches.',
    imageUrl: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?q=80&w=800&auto=format&fit=crop',
    budgetLevel: 'Medium',
    category: 'Food',
    region: 'La Goulette'
  },
  fondouk: {
    id: 'fondouk',
    name: 'Fondouk El Attarine',
    description: 'A beautifully restored caravanserai in the Medina serving traditional Tunisian lunch menus at a moderate price.',
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop',
    budgetLevel: 'Medium',
    category: 'Food',
    region: 'Tunis'
  },
  sidibousaid: {
    id: 'sidibousaid',
    name: 'Sidi Bou Said Guided Walk',
    description: 'A picturesque town known for its extensive use of blue and white colors, offering stunning views of the Mediterranean.',
    imageUrl: 'https://images.unsplash.com/photo-1542317148-8b4bdccb33ea?q=80&w=800&auto=format&fit=crop',
    budgetLevel: 'Medium',
    category: 'Activity',
    region: 'Sidi Bou Said'
  },
  antonin_baths: {
    id: 'antonin_baths',
    name: 'Baths of Antoninus',
    description: 'The vast ruins of the largest Roman baths built on the African continent.',
    imageUrl: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=800&auto=format&fit=crop',
    budgetLevel: 'Medium',
    category: 'Activity',
    region: 'Carthage'
  },
  cafe_des_delices: {
    id: 'cafe_des_delices',
    name: 'Café des Délices',
    description: 'Famous cafe with terraced seating overlooking the sea. Moderate prices for drinks and snacks.',
    imageUrl: 'https://images.unsplash.com/photo-1542317148-8b4bdccb33ea?q=80&w=800&auto=format&fit=crop',
    budgetLevel: 'Medium',
    category: 'Food',
    region: 'Sidi Bou Said'
  },

  // HIGH BUDGET
  dar_el_jeld: {
    id: 'dar_el_jeld',
    name: 'Dar El Jeld Restaurant',
    description: 'One of the most luxurious dining experiences in the Medina, offering fine Tunisian gastronomy in a stunning palace setting.',
    imageUrl: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=800&auto=format&fit=crop',
    budgetLevel: 'High',
    category: 'Food',
    region: 'Tunis'
  },
  residence_spa: {
    id: 'residence_spa',
    name: 'The Residence Thalasso Spa',
    description: 'A premium thalassotherapy and spa experience in Gammarth for ultimate relaxation.',
    imageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop',
    budgetLevel: 'High',
    category: 'Activity',
    region: 'Gammarth'
  },
  private_yacht: {
    id: 'private_yacht',
    name: 'Private Yacht Charter Gammarth',
    description: 'Rent a private yacht for the afternoon to cruise the Mediterranean coastline in luxury.',
    imageUrl: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=800&auto=format&fit=crop',
    budgetLevel: 'High',
    category: 'Activity',
    region: 'Gammarth'
  },
  villa_didon: {
    id: 'villa_didon',
    name: 'Villa Didon Carthage',
    description: 'A high-end restaurant and hotel overlooking the Bay of Tunis, offering international gourmet cuisine.',
    imageUrl: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=800&auto=format&fit=crop',
    budgetLevel: 'High',
    category: 'Food',
    region: 'Carthage'
  },
  private_carthage_tour: {
    id: 'private_carthage_tour',
    name: 'Exclusive Carthage VIP Tour',
    description: 'A private, historian-led tour of the Carthage ruins with exclusive access to restricted archaeological zones.',
    imageUrl: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=800&auto=format&fit=crop',
    budgetLevel: 'High',
    category: 'Activity',
    region: 'Carthage'
  },
  heli_tour: {
    id: 'heli_tour',
    name: 'Helicopter Tour of Tunis',
    description: 'See the Medina, Carthage, and Sidi Bou Said from above in a private helicopter flight.',
    imageUrl: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=800&auto=format&fit=crop',
    budgetLevel: 'High',
    category: 'Activity',
    region: 'Tunis'
  },
  the_cliff: {
    id: 'the_cliff',
    name: 'The Cliff Restaurant',
    description: 'A luxurious dining experience perched on a cliff in La Marsa with breathtaking sea views.',
    imageUrl: 'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?q=80&w=800&auto=format&fit=crop',
    budgetLevel: 'High',
    category: 'Food',
    region: 'La Marsa'
  },
  golf_carthage: {
    id: 'golf_carthage',
    name: 'Golf de Carthage',
    description: 'An exclusive 18-hole golf course set in a beautiful landscape.',
    imageUrl: 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?q=80&w=800&auto=format&fit=crop',
    budgetLevel: 'High',
    category: 'Activity',
    region: 'La Soukra'
  }
};

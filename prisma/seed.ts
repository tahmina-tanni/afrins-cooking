import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding Afrin\'s Cooking database...');

  // Password hashes
  const adminPassword = await bcrypt.hash('admin123456', 10);
  const userPassword = await bcrypt.hash('user123456', 10);

  // 1. Create Admin & Founder User
  const admin = await prisma.user.upsert({
    where: { email: 'tahmina@afrinscooking.com' },
    update: {},
    create: {
      name: 'Tahmina Tanni',
      email: 'tahmina@afrinscooking.com',
      password: adminPassword,
      role: 'ADMIN',
      status: 'ACTIVE',
      image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=400&q=80',
    },
  });

  // 2. Create Chef Collaborators
  const afrin = await prisma.user.upsert({
    where: { email: 'afrin@afrinscooking.com' },
    update: {},
    create: {
      name: 'Afrin Rahman',
      email: 'afrin@afrinscooking.com',
      password: userPassword,
      role: 'USER',
      status: 'ACTIVE',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    },
  });

  const nusrat = await prisma.user.upsert({
    where: { email: 'nusrat@afrinscooking.com' },
    update: {},
    create: {
      name: 'Nusrat Jahan',
      email: 'nusrat@afrinscooking.com',
      password: userPassword,
      role: 'USER',
      status: 'ACTIVE',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
    },
  });

  // 3. Create Curated Signature Recipes with High-Res Photos
  const recipesData = [
    {
      title: 'Grandma’s Shahi Mutton Kacchi Biryani',
      description: 'Slow-cooked fragrant chinigura rice layered with tender marinated mutton chunks, golden fried potatoes, saffron milk, and aromatic whole spices in the authentic Old Dhaka dum style.',
      image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1200&q=80',
      ingredients: JSON.stringify([
        '1 kg Premium Mutton shoulder cut into generous pieces',
        '750g Chinigura or Basmati rice, soaked for 30 mins',
        '4 medium Potatoes, halved and fried in ghee with pinch of orange food color',
        '1 cup Thick Yogurt (Tok Doi)',
        '1/2 cup Ghee & Mustard oil blend',
        '2 tbsp Ginger-garlic paste',
        '1 tbsp Shahi Garam Masala (cardamom, mace, nutmeg, cinnamon, cloves, shahi jeera)',
        '1/2 cup Saffron-infused warm whole milk',
        '1 cup Crispy Golden Fried Onions (Beresta)',
        '10-12 Dried Plums (Alubukhara) & Rose water'
      ]),
      instructions: JSON.stringify([
        'Marinate the mutton pieces with yogurt, ginger-garlic paste, half the beresta, raw papaya paste, shahi garam masala, and ghee for at least 4 hours (or overnight).',
        'Parboil the soaked rice with whole spices (cinnamon, bay leaf, cardamom) until 70% cooked, then drain thoroughly.',
        'In a heavy-bottomed handi, layer the marinated raw mutton at the bottom. Arrange the fried potatoes and alubukhara evenly over the meat.',
        'Cover with the warm parboiled rice. Drizzle saffron milk, remaining ghee, rose water, and sprinkle fried onions on top.',
        'Seal the handi lid tightly with dough or aluminum foil. Cook on high heat for 10 minutes, then transfer onto a tawa over low dum heat for 1 hour 15 minutes.',
        'Let it rest for 15 minutes before gently opening and fluffing from the bottom with a flat spatula. Serve steaming hot with borhani and cucumber salad.'
      ]),
      cookingTime: 90,
      difficulty: 'HARD' as const,
      cuisine: 'Bengali Heritage',
      category: 'Dinner',
      status: 'PUBLISHED' as const,
      authorId: admin.id,
    },
    {
      title: 'Rosemary Garlic Herb-Crusted Lamb Cutlets',
      description: 'Succulent lamb cutlets pan-seared to perfection with fresh rosemary, garlic butter baste, and served alongside roasted baby potatoes and asparagus.',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
      ingredients: JSON.stringify([
        '8 French-trimmed Lamb cutlets',
        '4 cloves Garlic, crushed',
        '3 sprigs Fresh Rosemary, finely chopped',
        '3 tbsp Extra virgin olive oil',
        '3 tbsp Unsalted butter',
        '1 tsp Coarse sea salt & crushed black peppercorns',
        'Fresh lemon wedges for finishing'
      ]),
      instructions: JSON.stringify([
        'Pat the lamb cutlets dry with kitchen paper and season generously with salt, crushed pepper, olive oil, and minced rosemary.',
        'Heat a heavy cast-iron skillet over high heat until smoking hot.',
        'Sear cutlets for 3-4 minutes per side to develop a caramelized, golden-brown crust.',
        'Lower heat slightly, add butter, crushed garlic cloves, and rosemary sprigs to the pan.',
        'Baste the cutlets continuously with foaming aromatic butter for another 2 minutes until cooked medium.',
        'Rest on a warm board for 5 minutes before serving with a squeeze of fresh lemon juice.'
      ]),
      cookingTime: 25,
      difficulty: 'MEDIUM' as const,
      cuisine: 'Continental',
      category: 'Dinner',
      status: 'PUBLISHED' as const,
      authorId: admin.id,
    },
    {
      title: 'Fluffy Sourdough Avocado Poached Egg Toast',
      description: 'Artisan toasted sourdough bread topped with velvety lemon-mashed Hass avocado, perfectly runny poached eggs, and chili flakes.',
      image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1200&q=80',
      ingredients: JSON.stringify([
        '2 thick slices Rustic Sourdough bread',
        '1 ripe Hass Avocado',
        '2 Organic Free-Range Eggs',
        '1 tbsp White Vinegar',
        '1/2 Lemon, juiced',
        'Pinch of sea salt flakes, red chili flakes & toasted sesame seeds',
        'Drizzle of Extra Virgin Olive Oil'
      ]),
      instructions: JSON.stringify([
        'Toast the sourdough slices until deeply golden and crunchy on the edges.',
        'Mash the ripe avocado in a shallow bowl with lemon juice, salt, and black pepper.',
        'Bring a deep pot of water to a gentle simmer with white vinegar. Swirl to create a whirlpool and drop eggs into the center, poaching for 3 minutes.',
        'Spread the mashed avocado generously over the hot sourdough toasts.',
        'Carefully lift poached eggs with a slotted spoon, dry slightly, and place over the avocado.',
        'Garnish with chili flakes, sesame seeds, and a golden drizzle of olive oil.'
      ]),
      cookingTime: 15,
      difficulty: 'EASY' as const,
      cuisine: 'Modern Breakfast',
      category: 'Breakfast',
      status: 'PUBLISHED' as const,
      authorId: afrin.id,
    },
    {
      title: 'Molten Belgian Dark Chocolate Ganache Lava Cake',
      description: 'Decadent individual warm chocolate cakes with a luscious, flowing molten center, dusted with cocoa and served with vanilla ice cream.',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=80',
      ingredients: JSON.stringify([
        '120g Premium Dark Belgian Chocolate (70%)',
        '1/2 cup Unsalted Butter',
        '2 Whole Eggs + 2 Egg Yolks',
        '1/4 cup Granulated Sugar',
        '2 tbsp All-Purpose Flour',
        '1 tsp Pure Vanilla Bean Extract',
        'Cocoa powder for dusting ramekins'
      ]),
      instructions: JSON.stringify([
        'Preheat oven to 220°C (425°F). Generously butter 4 ceramic ramekins and dust with dark cocoa powder.',
        'Gently melt dark chocolate and butter together in a heatproof bowl over a pot of simmering water.',
        'In a bowl, whisk eggs, yolks, vanilla, and sugar on high speed until pale, thick, and doubled in volume.',
        'Fold the melted chocolate mixture gently into the whipped eggs, then sift in the flour and fold just until combined.',
        'Divide batter evenly into prepared ramekins and bake for exactly 11-12 minutes until sides are set but center remains soft.',
        'Invert gently onto dessert plates, dust with powdered sugar, and serve immediately with vanilla bean gelato.'
      ]),
      cookingTime: 25,
      difficulty: 'HARD' as const,
      cuisine: 'French Patisserie',
      category: 'Dessert',
      status: 'PUBLISHED' as const,
      authorId: afrin.id,
    },
    {
      title: 'Sizzling Spicy Garlic Butter Ramen with Chashu',
      description: 'Rich, savory 15-minute ramen in an aromatic chili garlic butter broth with ramen noodles, soft-boiled marinated egg, and crisp scallions.',
      image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1200&q=80',
      ingredients: JSON.stringify([
        '2 packs Fresh Ramen noodles',
        '3 cups Rich Chicken or Dashi Broth',
        '2 tbsp Salted Butter & 1 tbsp Sesame Oil',
        '4 cloves Garlic, minced',
        '1 tbsp Chili Crisp or Gochujang',
        '2 tbsp Japanese Soy Sauce & Mirin',
        '2 Soft-boiled eggs (Ajitsuke Tamago), halved',
        'Sliced scallions, toasted sesame seeds, and nori sheets'
      ]),
      instructions: JSON.stringify([
        'Melt butter with sesame oil in a pot over medium flame. Sauté minced garlic and chili paste for 60 seconds until fragrant.',
        'Pour in the broth, soy sauce, and mirin. Bring to a rapid simmer for 5 minutes to combine the deep flavors.',
        'In a separate pot of boiling water, cook ramen noodles for 2-3 minutes until springy and chewy; drain well.',
        'Divide hot noodles between large ramen bowls and ladle the rich spicy garlic butter broth over top.',
        'Garnish with soft-boiled egg halves, scallions, nori sheets, and a sprinkle of toasted sesame seeds.'
      ]),
      cookingTime: 15,
      difficulty: 'EASY' as const,
      cuisine: 'Japanese Fusion',
      category: 'Quick Meals',
      status: 'PUBLISHED' as const,
      authorId: nusrat.id,
    },
    {
      title: 'Mediterranean Salmon & Quinoa Harvest Bowl',
      description: 'Pan-crisped Norwegian salmon fillets over seasoned quinoa, cherry tomatoes, kalamata olives, crisp cucumbers, and citrus herb dressing.',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80',
      ingredients: JSON.stringify([
        '2 Fresh Norwegian Salmon fillets (skin-on)',
        '1 cup Cooked Fluffy Tri-Color Quinoa',
        '1 cup Cherry Tomatoes, halved',
        '1 Persian Cucumber, sliced into ribbons',
        '1/2 cup Kalamata olives & Crumbled Greek Feta',
        'Juice of 1 fresh Lemon & 3 tbsp Extra Virgin Olive Oil',
        'Fresh dill and crushed garlic'
      ]),
      instructions: JSON.stringify([
        'Season salmon fillets with salt, cracked black pepper, and garlic powder.',
        'Heat a drizzle of olive oil in a non-stick skillet over medium-high heat. Sear salmon skin-side down for 5 minutes until crispy, flip and cook for 3 minutes.',
        'Whisk lemon juice, olive oil, minced garlic, chopped dill, and sea salt in a small bowl for the vinaigrette.',
        'Assemble bowls: arrange warm quinoa base, fresh cucumber ribbons, cherry tomatoes, olives, and feta cheese.',
        'Place the hot crispy salmon fillet in the center and drizzle with fresh lemon-dill vinaigrette.'
      ]),
      cookingTime: 25,
      difficulty: 'MEDIUM' as const,
      cuisine: 'Mediterranean',
      category: 'Lunch',
      status: 'PUBLISHED' as const,
      authorId: nusrat.id,
    }
  ];

  for (const recipeData of recipesData) {
    const existing = await prisma.recipe.findFirst({
      where: { title: recipeData.title }
    });

    if (!existing) {
      const createdRecipe = await prisma.recipe.create({
        data: recipeData
      });

      // Add initial rating & review from Tahmina
      await prisma.rating.create({
        data: {
          value: 5,
          userId: admin.id,
          recipeId: createdRecipe.id
        }
      });

      await prisma.comment.create({
        data: {
          content: 'This recipe is one of my all-time favorites! Perfect balance of aroma, texture, and homemade warmth.',
          userId: admin.id,
          recipeId: createdRecipe.id
        }
      });
    }
  }

  console.log('Afrin\'s Cooking database seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

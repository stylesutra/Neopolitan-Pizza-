import { Flame, Leaf, Sparkles, Utensils } from 'lucide-react';
import type { PageRoute } from '../types';
import { OFFICIAL_PRODUCT_IMAGES, UPLOADED_PHOTOS } from '../utils/assets';
import { ProductVisual } from './ProductVisual';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-[#F7F1E7]">
      {/* Header */}
      <section className="py-14 sm:py-20 border-b border-[#20201E]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B83A2D]">
              Our Story · Waghodia Road Café
            </p>
            <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-bold text-[#20201E] leading-tight">
              A Modern Café for Craft Pizza, Comfort Bowls & Conversation
            </h1>
            <p className="mt-5 text-base text-[#20201E]/80 leading-relaxed">
              Located opposite Sumandeep Vidhyapeeth at GF 22, Arcade, Neopolitan Pizza blends
              relaxed botanical café warmth with an expansive menu designed for college students,
              young professionals, couples, and families.
            </p>
            <p className="mt-3 text-base text-[#20201E]/80 leading-relaxed">
              From our classic Italian Margherita and Tandoori Paneer Supreme to BBQ Chicken Supreme,
              creamy Alfredo Pasta, Mediterranean salads, signature cold coffee, and Student Sharing
              Combos, every plate is crafted for memorable casual dining.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden aspect-[16/11] shadow-md bg-[#EAE2D3]">
              <ProductVisual
                src={UPLOADED_PHOTOS.interiorNeonBrick}
                alt="Inside Neopolitan Pizza dining hall with brick wall and green booths"
                title="Neopolitan Pizza Interior"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy & Approach */}
      <section className="py-16 bg-white border-b border-[#20201E]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#59634A]">
              Café Philosophy
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#20201E]">
              Fresh Ingredients, Honest Value & Thoughtful Variety
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Flame,
                title: 'Freshly Baked to Order',
                desc: 'Hand-stretched crusts baked golden with signature tomato sauces, aged cheddar, parmesan blends, and bubbling mozzarella.',
              },
              {
                icon: Leaf,
                title: 'Veg, Non-Veg & Jain Options',
                desc: 'Clear dietary care across vegetarian classics, hearty chicken pizzas, fresh garden salads, and customizable Jain options.',
              },
              {
                icon: Utensils,
                title: 'Italian & Café Favourites',
                desc: 'From Creamy Alfredo, Pink Sauce Pasta, and Cheesecake to Tandoori Paneer Tikka, Hakka Noodles, and Belgian Shakes.',
              },
              {
                icon: Sparkles,
                title: 'Botanical Casual Ambience',
                desc: 'Warm woven pendant lamps, arched wall lighting, hanging greenery, and emerald cushioned booths create an inviting café vibe.',
              },
            ].map((card) => (
              <div
                key={card.title}
                className="p-6 rounded-2xl bg-[#F7F1E7]/60 border border-[#20201E]/10"
              >
                <card.icon className="w-6 h-6 text-[#B83A2D]" aria-hidden="true" />
                <h3 className="mt-4 font-serif text-xl font-bold text-[#20201E]">{card.title}</h3>
                <p className="mt-2 text-sm text-[#20201E]/75 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Café Photographs & Dining Highlights */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-[#EAE2D3]">
              <ProductVisual
                src={UPLOADED_PHOTOS.interiorDiningRoom}
                alt="Dining booths inside Neopolitan Pizza Waghodia"
                title="Main Dining Room"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-[#EAE2D3]">
              <ProductVisual
                src={OFFICIAL_PRODUCT_IMAGES.P003}
                alt="Paneer Tikka Delight artisan pizza"
                title="Paneer Tikka Delight"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-[#EAE2D3]">
              <ProductVisual
                src={OFFICIAL_PRODUCT_IMAGES.P018}
                alt="Creamy Alfredo White Sauce Pasta"
                title="Alfredo White Sauce Pasta"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-[#EAE2D3]">
              <ProductVisual
                src={UPLOADED_PHOTOS.interiorEveningGlass}
                alt="Evening glass facade of Neopolitan Pizza"
                title="Storefront View"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-serif text-3xl font-bold text-[#1C1B19]">
              The Waghodia Road Café Experience
            </h2>
            <p className="text-sm text-[#1C1B19]/80 leading-relaxed">
              Open daily from 11:00 AM to 11:00 PM opposite Sumandeep Vidhyapeeth, our café welcomes
              guests for cozy booth dining, group reservations, quick student takeaways, and online
              delivery.
            </p>

            <div className="p-5 rounded-xl bg-white border border-[#1C1B19]/10 space-y-2 text-xs text-[#1C1B19]/80">
              <p className="font-semibold text-[#1C1B19] uppercase tracking-wider">
                Café Highlights
              </p>
              <p>
                <span className="font-semibold text-[#1C1B19]">Dining Modes:</span> Dine-In ·
                Table Reservations · Takeaway · Home Delivery
              </p>
              <p>
                <span className="font-semibold text-[#1C1B19]">Specialties:</span> Veg & Non-Veg
                Pizzas, Cheese Burst Garlic Bread, Gourmet Pastas, Indian Starters, Desserts &
                Student Combos
              </p>
              <p>
                <span className="font-semibold text-[#1C1B19]">Student Privilege:</span> Extra 5%
                Off for Students (Code: STUDENT5)
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="px-5 py-2.5 rounded-xl bg-[#B83A2D] text-white text-sm font-semibold hover:bg-[#9E2F23] transition-colors"
              >
                Explore Our Menu
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-5 py-2.5 rounded-xl bg-[#1C1B19] text-white text-sm font-semibold hover:bg-[#353532] transition-colors"
              >
                Reserve a Table
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Attribution Note */}
      <section className="pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#120E0C] text-[#FAF6EE] border border-[#E0B45C]/25 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-4xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E0B45C]">
                Academic Project Attribution
              </p>
              <p className="text-sm sm:text-base text-[#FAF6EE]/90 leading-relaxed">
                This is an independent student project developed by{' '}
                <strong className="text-white">Shlok Negi</strong> for the{' '}
                <strong className="text-white">IIMB BBA DBE Website Development Course</strong>,
                created with permission strictly for academic purposes and not for commercial or
                financial use.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

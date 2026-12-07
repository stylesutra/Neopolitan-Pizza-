import { motion } from 'motion/react';
import type { MenuCategory } from '../types';

export type CategoryVisualKey = 'All' | MenuCategory;

interface CategoryArtworkProps {
  category: CategoryVisualKey;
  className?: string;
}

export function getCategoryActionLabel(category: CategoryVisualKey): string {
  switch (category) {
    case 'Vegetarian Pizza':
      return 'Hand-stretched veggie wood-fired pizza';
    case 'Non-Vegetarian Pizza':
      return 'Smoky chicken & pepperoni wood-fired pizza';
    case 'Garlic Bread':
      return 'Golden cheese-pull garlic bread';
    case 'Pasta':
      return 'Twirling creamy penne & spaghetti pasta';
    case 'Soup':
      return 'Steaming warm artisan café soup';
    case 'Salads':
      return 'Crisp tossed garden & Mediterranean salad';
    case 'French Fries':
      return 'Crispy golden seasoned fries';
    case 'Indian Starters':
      return 'Char-grilled tandoori & café starters';
    case 'Desserts':
      return 'Warm chocolate brownie & creamy scoop';
    case 'Beverages':
      return 'Chilled fizzy mocktails & cold coffee';
    case 'Student & Café Combos':
      return 'Complete sharing feast platter';
    default:
      return 'Freshly crafted Neopolitan menu';
  }
}

export function getCategoryCartTagline(category: MenuCategory): string {
  switch (category) {
    case 'Vegetarian Pizza':
      return 'Veggie wood-fired pizza added!';
    case 'Non-Vegetarian Pizza':
      return 'Non-Veg signature pizza added!';
    case 'Garlic Bread':
      return 'Cheesy garlic bread added!';
    case 'Pasta':
      return 'Steaming pasta bowl added!';
    case 'Soup':
      return 'Hot café soup added!';
    case 'Salads':
      return 'Fresh tossed salad added!';
    case 'French Fries':
      return 'Crispy fries added!';
    case 'Indian Starters':
      return 'Sizzling starter platter added!';
    case 'Desserts':
      return 'Sweet dessert treat added!';
    case 'Beverages':
      return 'Chilled beverage added!';
    case 'Student & Café Combos':
      return 'Combo feast added!';
  }
}

/**
 * 11 distinct, richly animated Framer Motion SVG illustrations — one for every single
 * menu category (plus the full Neopolitan hearth wheel for 'All').
 */
export function CategoryAnimatedArtwork({
  category,
  className = 'w-full h-full',
}: CategoryArtworkProps) {
  switch (category) {
    case 'Vegetarian Pizza':
      return (
        <motion.svg
          viewBox="0 0 160 160"
          fill="none"
          className={className}
          initial={{ scale: 0.75, rotate: -25 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          aria-hidden="true"
        >
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 22, ease: 'linear' }}
            style={{ transformOrigin: '80px 80px' }}
          >
            <circle cx="80" cy="80" r="64" fill="#E0B45C" stroke="#C48131" strokeWidth="6" />
            <circle cx="80" cy="80" r="52" fill="#B82925" />
            {/* Melted Mozzarella */}
            <circle cx="58" cy="60" r="10" fill="#FFF9EC" />
            <circle cx="102" cy="58" r="9.5" fill="#FFF9EC" />
            <circle cx="80" cy="82" r="11" fill="#FFF9EC" />
            <circle cx="56" cy="102" r="9" fill="#FFF9EC" />
            <circle cx="104" cy="102" r="10" fill="#FFF9EC" />
            {/* Bell Peppers, Olives & Basil */}
            <circle cx="80" cy="48" r="5" fill="#59634A" />
            <circle cx="48" cy="82" r="4.5" fill="#120E0C" />
            <circle cx="112" cy="82" r="4.5" fill="#120E0C" />
            <ellipse cx="68" cy="70" rx="7" ry="3.5" transform="rotate(-24 68 70)" fill="#59634A" />
            <ellipse cx="94" cy="92" rx="7" ry="3.5" transform="rotate(20 94 92)" fill="#59634A" />
            <path d="M72 110Q80 104 88 110" stroke="#E0B45C" strokeWidth="4" strokeLinecap="round" />
            <g stroke="#120E0C" strokeOpacity="0.3" strokeWidth="2">
              <line x1="80" y1="16" x2="80" y2="144" />
              <line x1="16" y1="80" x2="144" y2="80" />
              <line x1="35" y1="35" x2="125" y2="125" />
              <line x1="125" y1="35" x2="35" y2="125" />
            </g>
          </motion.g>
        </motion.svg>
      );

    case 'Non-Vegetarian Pizza':
      return (
        <motion.svg
          viewBox="0 0 160 160"
          fill="none"
          className={className}
          initial={{ scale: 0.75, rotate: 25 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          aria-hidden="true"
        >
          {/* Sizzling Flame Ring */}
          <motion.circle
            cx="80"
            cy="80"
            r="70"
            stroke="#E0B45C"
            strokeOpacity="0.45"
            strokeWidth="2.5"
            strokeDasharray="8 6"
            animate={{ rotate: -360, scale: [1, 1.04, 1] }}
            transition={{
              rotate: { repeat: Infinity, duration: 16, ease: 'linear' },
              scale: { repeat: Infinity, duration: 1.4, ease: 'easeInOut' },
            }}
            style={{ transformOrigin: '80px 80px' }}
          />
          <circle cx="80" cy="80" r="62" fill="#DAA04A" stroke="#9B4D18" strokeWidth="6" />
          <circle cx="80" cy="80" r="50" fill="#B82925" />
          {/* Cheese */}
          <circle cx="80" cy="80" r="42" fill="#FFF2CA" fillOpacity="0.38" />
          {/* Pepperoni & Roast Chicken Bites */}
          {[
            { cx: 60, cy: 58, r: 9, fill: '#8B1916', d: 0 },
            { cx: 102, cy: 62, r: 9, fill: '#8B1916', d: 0.1 },
            { cx: 80, cy: 82, r: 10, fill: '#8B1916', d: 0.2 },
            { cx: 58, cy: 102, r: 8.5, fill: '#8B1916', d: 0.15 },
            { cx: 100, cy: 102, r: 9, fill: '#8B1916', d: 0.25 },
            { cx: 80, cy: 52, r: 6, fill: '#C87638', d: 0.08 },
            { cx: 50, cy: 80, r: 6, fill: '#C87638', d: 0.18 },
            { cx: 110, cy: 82, r: 6, fill: '#C87638', d: 0.28 },
          ].map((t, i) => (
            <motion.circle
              key={i}
              cx={t.cx}
              cy={t.cy}
              r={t.r}
              fill={t.fill}
              animate={{ scale: [1, 1.12, 1] }}
              transition={{ repeat: Infinity, duration: 1.6, delay: t.d }}
              style={{ transformOrigin: `${t.cx}px ${t.cy}px` }}
            />
          ))}
        </motion.svg>
      );

    case 'Garlic Bread':
      return (
        <motion.svg
          viewBox="0 0 160 160"
          fill="none"
          className={className}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          aria-hidden="true"
        >
          {/* Warm Aroma Steam */}
          {[56, 80, 104].map((x, idx) => (
            <motion.path
              key={x}
              d={`M${x} 46 C${x - 6} 36, ${x + 6} 28, ${x} 18`}
              stroke="#E0B45C"
              strokeWidth="3.5"
              strokeLinecap="round"
              animate={{ opacity: [0.25, 0.95, 0.25], y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, delay: idx * 0.25 }}
            />
          ))}
          {/* Back Garlic Bread Loaf */}
          <motion.g
            animate={{ y: [0, -3, 0], rotate: [-4, -1, -4] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
            style={{ transformOrigin: '80px 92px' }}
          >
            <rect x="24" y="64" width="112" height="44" rx="20" fill="#C98834" stroke="#854E14" strokeWidth="4" />
            <rect x="33" y="71" width="94" height="30" rx="14" fill="#FFF2BF" />
          </motion.g>
          {/* Lifting Cheese-Pull Slice */}
          <motion.g
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          >
            {/* Melted Cheese Strands */}
            <path d="M62 84L58 106M80 84L80 110M98 84L102 106" stroke="#FFE57F" strokeWidth="5" strokeLinecap="round" />
            <rect x="42" y="50" width="76" height="34" rx="15" fill="#E0B45C" stroke="#854E14" strokeWidth="3.5" />
            <rect x="49" y="56" width="62" height="22" rx="10" fill="#FFF7D6" />
            {/* Oregano & Parsley Flakes */}
            <circle cx="64" cy="67" r="2.5" fill="#59634A" />
            <circle cx="80" cy="64" r="2.8" fill="#59634A" />
            <circle cx="96" cy="68" r="2.5" fill="#59634A" />
            <circle cx="72" cy="70" r="2" fill="#B82925" />
          </motion.g>
        </motion.svg>
      );

    case 'Pasta':
      return (
        <motion.svg
          viewBox="0 0 160 160"
          fill="none"
          className={className}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          aria-hidden="true"
        >
          {/* Rising Steam */}
          {[58, 102].map((x, i) => (
            <motion.path
              key={x}
              d={`M${x} 44 C${x - 5} 34, ${x + 5} 26, ${x} 16`}
              stroke="#E0B45C"
              strokeWidth="3"
              strokeLinecap="round"
              animate={{ opacity: [0.2, 0.9, 0.2], y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 1.6, delay: i * 0.35 }}
            />
          ))}
          {/* Pasta Mound */}
          <path d="M36 86C36 62 56 52 80 52C104 52 124 62 124 86H36Z" fill="#F5D57A" />
          {/* Tomato Sauce Ribbon & Herbs */}
          <path d="M48 74C62 64 98 64 112 74" stroke="#B82925" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="80" cy="60" rx="10" ry="4.5" fill="#59634A" />
          {/* Twirling Fork Lifting Spaghetti */}
          <motion.g
            animate={{ y: [0, -8, 0], rotate: [-4, 4, -4] }}
            transition={{ repeat: Infinity, duration: 1.7, ease: 'easeInOut' }}
            style={{ transformOrigin: '80px 44px' }}
          >
            <line x1="80" y1="16" x2="80" y2="54" stroke="#E0B45C" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M72 42V56M80 42V58M88 42V56" stroke="#E0B45C" strokeWidth="2.8" strokeLinecap="round" />
            <ellipse cx="80" cy="56" rx="14" ry="7" fill="#F7DC88" stroke="#D9A843" strokeWidth="2" />
          </motion.g>
          {/* Ceramic Pasta Bowl */}
          <path d="M24 84H136C132 118 110 134 80 134C50 134 28 118 24 84Z" fill="#FAF6EE" stroke="#E0B45C" strokeWidth="4" />
          <path d="M44 96H116" stroke="#B82925" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
        </motion.svg>
      );

    case 'Soup':
      return (
        <motion.svg
          viewBox="0 0 160 160"
          fill="none"
          className={className}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          aria-hidden="true"
        >
          {/* Three Smooth Rising Steam Waves */}
          {[54, 80, 106].map((x, idx) => (
            <motion.path
              key={x}
              d={`M${x} 56 C${x - 7} 44, ${x + 7} 32, ${x} 20`}
              stroke="#FAF6EE"
              strokeOpacity="0.85"
              strokeWidth="3.5"
              strokeLinecap="round"
              animate={{ opacity: [0.2, 1, 0.2], y: [2, -8, 2] }}
              transition={{ repeat: Infinity, duration: 1.8, delay: idx * 0.28 }}
            />
          ))}
          {/* Bobbing Spoon */}
          <motion.path
            d="M98 68L124 34"
            stroke="#E0B45C"
            strokeWidth="5"
            strokeLinecap="round"
            animate={{ rotate: [-5, 5, -5] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            style={{ transformOrigin: '98px 68px' }}
          />
          {/* Rich Soup Surface */}
          <ellipse cx="80" cy="78" rx="54" ry="15" fill="#D94B2B" stroke="#FAF6EE" strokeWidth="4" />
          {/* Cream Swirl & Bobbing Croutons */}
          <motion.path
            d="M54 78C64 72 92 72 104 79"
            stroke="#FFF4DC"
            strokeWidth="3.5"
            strokeLinecap="round"
            animate={{ scaleX: [0.95, 1.05, 0.95] }}
            transition={{ repeat: Infinity, duration: 2 }}
            style={{ transformOrigin: '80px 76px' }}
          />
          <motion.rect
            x="64"
            y="72"
            width="10"
            height="8"
            rx="2"
            fill="#E0B45C"
            animate={{ y: [72, 70, 72] }}
            transition={{ repeat: Infinity, duration: 1.4 }}
          />
          <motion.rect
            x="84"
            y="74"
            width="9"
            height="7"
            rx="2"
            fill="#E0B45C"
            animate={{ y: [74, 72, 74] }}
            transition={{ repeat: Infinity, duration: 1.4, delay: 0.4 }}
          />
          {/* Tureen Bowl */}
          <path d="M26 78C26 116 48 134 80 134C112 134 134 116 134 78" fill="#FAF6EE" stroke="#E0B45C" strokeWidth="4" />
          <path d="M56 134H104" stroke="#E0B45C" strokeWidth="6" strokeLinecap="round" />
        </motion.svg>
      );

    case 'Salads':
      return (
        <motion.svg
          viewBox="0 0 160 160"
          fill="none"
          className={className}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          aria-hidden="true"
        >
          {/* Floating Tossed Salad Leaves & Cherry Tomatoes */}
          <motion.g
            animate={{ y: [0, -9, 0] }}
            transition={{ repeat: Infinity, duration: 1.9, ease: 'easeInOut' }}
          >
            <ellipse cx="56" cy="64" rx="22" ry="12" transform="rotate(-24 56 64)" fill="#59634A" stroke="#8EB85C" strokeWidth="2.5" />
            <ellipse cx="102" cy="62" rx="22" ry="12" transform="rotate(22 102 62)" fill="#6C804E" stroke="#A6CE72" strokeWidth="2.5" />
            <ellipse cx="80" cy="54" rx="20" ry="11" fill="#7C9A56" stroke="#B7DC82" strokeWidth="2.5" />
            <circle cx="62" cy="52" r="7" fill="#B82925" />
            <circle cx="96" cy="50" r="6.5" fill="#B82925" />
            <circle cx="80" cy="68" r="5" fill="#FFF8E8" />
          </motion.g>
          {/* Crisp Wooden/Ceramic Salad Bowl */}
          <path d="M26 82H134C128 118 108 134 80 134C52 134 32 118 26 82Z" fill="#FAF6EE" stroke="#59634A" strokeWidth="4" />
          <path d="M40 94H120" stroke="#8EB85C" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />
        </motion.svg>
      );

    case 'French Fries':
      return (
        <motion.svg
          viewBox="0 0 160 160"
          fill="none"
          className={className}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          aria-hidden="true"
        >
          {/* Popping Golden Fries */}
          {[
            { x: 46, y: 36, h: 48, rot: -10, d: 0 },
            { x: 60, y: 26, h: 58, rot: -4, d: 0.15 },
            { x: 75, y: 22, h: 62, rot: 0, d: 0.08 },
            { x: 90, y: 27, h: 56, rot: 5, d: 0.22 },
            { x: 104, y: 36, h: 48, rot: 11, d: 0.12 },
          ].map((fry, i) => (
            <motion.rect
              key={i}
              x={fry.x}
              y={fry.y}
              width="12"
              height={fry.h}
              rx="4"
              fill={i % 2 === 0 ? '#E0B45C' : '#F4CC6B'}
              stroke="#B87A1E"
              strokeWidth="2"
              transform={`rotate(${fry.rot} ${fry.x + 6} ${fry.y + 30})`}
              animate={{ y: [fry.y, fry.y - 9, fry.y] }}
              transition={{ repeat: Infinity, duration: 1.5, delay: fry.d, ease: 'easeInOut' }}
            />
          ))}
          {/* Crimson Fry Box */}
          <path d="M38 68H122L112 134H48L38 68Z" fill="#B82925" stroke="#FAF6EE" strokeWidth="4" strokeLinejoin="round" />
          <circle cx="80" cy="100" r="13" fill="#E0B45C" />
        </motion.svg>
      );

    case 'Indian Starters':
      return (
        <motion.svg
          viewBox="0 0 160 160"
          fill="none"
          className={className}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          aria-hidden="true"
        >
          {/* Glowing Tandoor Embers */}
          {[46, 80, 114].map((x, idx) => (
            <motion.circle
              key={x}
              cx={x}
              cy="126"
              r="4"
              fill="#E0B45C"
              animate={{ opacity: [0.3, 1, 0.3], y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 1.4, delay: idx * 0.25 }}
            />
          ))}
          {/* Rotating Sizzling Tandoori Paneer Skewer */}
          <motion.g
            animate={{ rotate: [-6, 6, -6], y: [0, -4, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            style={{ transformOrigin: '80px 76px' }}
          >
            <line x1="26" y1="112" x2="134" y2="40" stroke="#FAF6EE" strokeWidth="4" strokeLinecap="round" />
            <rect x="44" y="84" width="20" height="20" rx="4" transform="rotate(-34 44 84)" fill="#D95724" stroke="#85260A" strokeWidth="2.5" />
            <circle cx="72" cy="80" r="8" fill="#59634A" />
            <rect x="78" y="60" width="20" height="20" rx="4" transform="rotate(-34 78 60)" fill="#E36B2B" stroke="#85260A" strokeWidth="2.5" />
            <circle cx="106" cy="58" r="8" fill="#B82925" />
          </motion.g>
          {/* Mint Chutney Bowl */}
          <ellipse cx="116" cy="118" rx="18" ry="8" fill="#59634A" stroke="#FAF6EE" strokeWidth="2.5" />
        </motion.svg>
      );

    case 'Desserts':
      return (
        <motion.svg
          viewBox="0 0 160 160"
          fill="none"
          className={className}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          aria-hidden="true"
        >
          {/* Plate */}
          <ellipse cx="80" cy="128" rx="52" ry="11" fill="#FAF6EE" stroke="#E0B45C" strokeWidth="3" />
          {/* Warm Chocolate Brownie */}
          <rect x="40" y="82" width="80" height="40" rx="8" fill="#4E2514" stroke="#2D1208" strokeWidth="3" />
          <path d="M40 90C54 88 64 102 80 94C96 86 106 100 120 92" stroke="#7A3C22" strokeWidth="5" strokeLinecap="round" />
          {/* Vanilla Ice Cream Scoop + Cherry */}
          <motion.g
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          >
            <circle cx="80" cy="68" r="21" fill="#FFF9EC" stroke="#E0B45C" strokeWidth="2.5" />
            <path d="M64 62C72 56 88 56 96 64" stroke="#5A2A16" strokeWidth="4" strokeLinecap="round" />
            <circle cx="80" cy="45" r="7" fill="#B82925" />
          </motion.g>
        </motion.svg>
      );

    case 'Beverages':
      return (
        <motion.svg
          viewBox="0 0 160 160"
          fill="none"
          className={className}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          aria-hidden="true"
        >
          <motion.g
            animate={{ rotate: [-4, 4, -4] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            style={{ transformOrigin: '80px 100px' }}
          >
            {/* Straw */}
            <path d="M94 24L84 60" stroke="#E0B45C" strokeWidth="5" strokeLinecap="round" />
            {/* Lemon Rim Slice */}
            <circle cx="110" cy="54" r="14" fill="#E0B45C" stroke="#FAF6EE" strokeWidth="2.5" />
            {/* Tall Chilled Glass */}
            <path d="M48 52H112L100 132H60L48 52Z" fill="#B82925" stroke="#FAF6EE" strokeWidth="4" strokeLinejoin="round" />
            {/* Fizzing Bubbles */}
            {[
              { cx: 72, cy: 112, d: 0 },
              { cx: 88, cy: 100, d: 0.4 },
              { cx: 76, cy: 84, d: 0.8 },
            ].map((b, i) => (
              <motion.circle
                key={i}
                cx={b.cx}
                cy={b.cy}
                r="4"
                fill="#FFF8E8"
                animate={{ y: [0, -18, 0], opacity: [0.2, 0.95, 0.2] }}
                transition={{ repeat: Infinity, duration: 1.5, delay: b.d }}
              />
            ))}
          </motion.g>
        </motion.svg>
      );

    case 'Student & Café Combos':
      return (
        <motion.svg
          viewBox="0 0 160 160"
          fill="none"
          className={className}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          aria-hidden="true"
        >
          {/* Mini Drink */}
          <motion.g
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 1.7 }}
          >
            <path d="M104 42H132L126 98H110L104 42Z" fill="#B82925" stroke="#FAF6EE" strokeWidth="3" />
            <line x1="120" y1="24" x2="117" y2="42" stroke="#E0B45C" strokeWidth="3.5" strokeLinecap="round" />
          </motion.g>
          {/* Mini Fries */}
          <motion.g
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 1.7, delay: 0.2 }}
          >
            <rect x="30" y="38" width="8" height="28" rx="3" fill="#E0B45C" />
            <rect x="42" y="32" width="8" height="34" rx="3" fill="#F4CC6B" />
            <path d="M24 58H60L55 96H29L24 58Z" fill="#59634A" stroke="#FAF6EE" strokeWidth="3" />
          </motion.g>
          {/* Center Sharing Pizza */}
          <motion.g
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
            style={{ transformOrigin: '80px 104px' }}
          >
            <circle cx="80" cy="106" r="34" fill="#E0B45C" stroke="#C48131" strokeWidth="4" />
            <circle cx="80" cy="106" r="27" fill="#B82925" />
            <circle cx="72" cy="98" r="5.5" fill="#FFF8E8" />
            <circle cx="89" cy="102" r="5" fill="#FFF8E8" />
            <circle cx="78" cy="115" r="5.5" fill="#FFF8E8" />
          </motion.g>
        </motion.svg>
      );

    case 'All':
    default:
      return (
        <motion.svg
          viewBox="0 0 160 160"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 24, ease: 'linear' }}
            style={{ transformOrigin: '80px 80px' }}
          >
            <circle cx="80" cy="80" r="64" fill="#E0B45C" stroke="#D39D4A" strokeWidth="6" />
            <circle cx="80" cy="80" r="52" fill="#B82925" />
            <circle cx="62" cy="60" r="10" fill="#FFF8E8" />
            <circle cx="98" cy="62" r="9" fill="#FFF8E8" />
            <circle cx="80" cy="82" r="10.5" fill="#FFF8E8" />
            <circle cx="60" cy="100" r="9" fill="#FFF8E8" />
            <circle cx="100" cy="100" r="9.5" fill="#FFF8E8" />
            <ellipse cx="80" cy="48" rx="7.5" ry="3.8" transform="rotate(-20 80 48)" fill="#59634A" />
            <ellipse cx="54" cy="80" rx="7.5" ry="3.8" transform="rotate(24 54 80)" fill="#59634A" />
            <ellipse cx="106" cy="80" rx="7.5" ry="3.8" transform="rotate(-24 106 80)" fill="#59634A" />
            <g stroke="#120E0C" strokeOpacity="0.32" strokeWidth="2">
              <line x1="80" y1="16" x2="80" y2="144" />
              <line x1="16" y1="80" x2="144" y2="80" />
              <line x1="35" y1="35" x2="125" y2="125" />
              <line x1="125" y1="35" x2="35" y2="125" />
            </g>
          </motion.g>
        </motion.svg>
      );
  }
}

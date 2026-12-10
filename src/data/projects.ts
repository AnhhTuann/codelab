import type { ProjectItem } from '../types/codelab';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'personal-portfolio',
    title: 'Personal Portfolio Website',
    description:
      'Design and ship a fast, responsive developer portfolio featuring a project grid, bio section, and accessible contact form.',
    skills: ['HTML5', 'CSS Grid', 'Responsive Design'],
    difficulty: 'Beginner',
    estimatedHours: 4,
    coverImage: '/src/assets/images/course_frontend_cover_1796875877080.jpg',
    theme: 'indigo',
    category: 'Web Layout',
    starterRepoSummary: 'Includes semantic HTML skeleton, CSS design tokens, and breakpoint checklist.',
    milestones: [
      {
        id: 'pp-1',
        title: 'Semantic Header & Hero',
        detail: 'Create accessible <header>, <nav>, and balanced hero introduction.',
      },
      {
        id: 'pp-2',
        title: 'Responsive Project Showcase Grid',
        detail: 'Use CSS Grid with repeat(auto-fit, minmax(280px, 1fr)) for cards.',
      },
      {
        id: 'pp-3',
        title: 'Validated Contact Form',
        detail: 'Add native input validation and accessible submit feedback.',
      },
    ],
  },
  {
    id: 'todo-list-app',
    title: 'To-do List Application',
    description:
      'Build an interactive task manager with keyboard creation, completion filters, and localStorage persistence.',
    skills: ['TypeScript', 'React', 'State Management'],
    difficulty: 'Beginner',
    estimatedHours: 3.5,
    theme: 'blue',
    category: 'Interactive UI',
    starterRepoSummary: 'Pre-configured Vite + TypeScript template with Task interface definitions.',
    milestones: [
      {
        id: 'td-1',
        title: 'Add & Toggle Tasks',
        detail: 'Implement immutable state updates for adding and completing tasks.',
      },
      {
        id: 'td-2',
        title: 'Filter Views (All / Active / Done)',
        detail: 'Wire segmented filter buttons without mutating the task array.',
      },
      {
        id: 'td-3',
        title: 'Persist State in localStorage',
        detail: 'Hydrate initial tasks safely on mount and sync updates.',
      },
    ],
  },
  {
    id: 'weather-dashboard',
    title: 'Weather Dashboard',
    description:
      'Fetch live meteorological forecasts, render hourly temperature trends, and handle loading and error states gracefully.',
    skills: ['JavaScript', 'REST APIs', 'Async/Await'],
    difficulty: 'Intermediate',
    estimatedHours: 5,
    coverImage: '/src/assets/images/project_showcase_thumb_1796875877238.jpg',
    theme: 'emerald',
    category: 'Data & APIs',
    starterRepoSummary: 'Mock & live Open-Meteo adapter with SVG sparkline helpers.',
    milestones: [
      {
        id: 'wd-1',
        title: 'City Search & Debouncing',
        detail: 'Query geocoding API cleanly with loading indicator.',
      },
      {
        id: 'wd-2',
        title: 'Hourly Forecast Visualization',
        detail: 'Plot temperature curves with accessible tabular labels.',
      },
      {
        id: 'wd-3',
        title: 'Offline & Error Recovery',
        detail: 'Provide clear retry actions when API requests fail.',
      },
    ],
  },
  {
    id: 'calculator-app',
    title: 'Calculator',
    description:
      'Implement a precision desktop calculator supporting keyboard input, operator precedence, and clear history tape.',
    skills: ['JavaScript', 'CSS Grid', 'Unit Testing'],
    difficulty: 'Beginner',
    estimatedHours: 3,
    theme: 'slate',
    category: 'Logic & UI',
    starterRepoSummary: 'Includes layout grid scaffold and pure arithmetic evaluator tests.',
    milestones: [
      {
        id: 'ca-1',
        title: 'CSS Grid Keypad Layout',
        detail: 'Align digits and operators cleanly with 44px+ touch targets.',
      },
      {
        id: 'ca-2',
        title: 'Pure Expression Evaluator',
        detail: 'Handle chained operations and decimal rounding safely.',
      },
      {
        id: 'ca-3',
        title: 'Keyboard Shortcuts',
        detail: 'Bind numeric keys, Enter, and Escape for fast entry.',
      },
    ],
  },
  {
    id: 'blog-website',
    title: 'Blog Website',
    description:
      'Build a technical publishing platform with markdown articles, category filters, reading time estimation, and clean typography.',
    skills: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    difficulty: 'Intermediate',
    estimatedHours: 6,
    theme: 'violet',
    category: 'Full Stack',
    starterRepoSummary: 'Includes sample MDX articles and dynamic [slug] routing setup.',
    milestones: [
      {
        id: 'bl-1',
        title: 'Article Index & Filtering',
        detail: 'Render articles with search and topic filters.',
      },
      {
        id: 'bl-2',
        title: 'Syntax-Highlighted Code Blocks',
        detail: 'Style multi-line technical snippets with copy-to-clipboard.',
      },
      {
        id: 'bl-3',
        title: 'SEO Metadata & OpenGraph',
        detail: 'Generate dynamic page titles and social meta tags.',
      },
    ],
  },
  {
    id: 'ecommerce-ui',
    title: 'E-commerce UI',
    description:
      'Create a minimalist storefront featuring product variants, live search, slide-over shopping bag, and subtotal calculation.',
    skills: ['React', 'TypeScript', 'Accessibility'],
    difficulty: 'Advanced',
    estimatedHours: 8,
    coverImage: '/src/assets/images/course_fullstack_cover_1796875877500.jpg',
    theme: 'amber',
    category: 'Frontend Architecture',
    starterRepoSummary: 'Product catalog JSON, cart reducer state machine, and WCAG checklist.',
    milestones: [
      {
        id: 'ec-1',
        title: 'Catalog Grid & Variant Picker',
        detail: 'Switch sizes and finishes while updating stock and price.',
      },
      {
        id: 'ec-2',
        title: 'Cart Drawer & Quantity Controls',
        detail: 'Support adding, incrementing, and removing line items.',
      },
      {
        id: 'ec-3',
        title: 'Accessible Checkout Summary',
        detail: 'Validate shipping inputs and display itemized totals.',
      },
    ],
  },
];

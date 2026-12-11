import type { Course } from '../../types/codelab';
import { createStructuredLesson } from './lessonBuilder';

export const HTML_CSS_ESSENTIALS_COURSE: Course = {
  id: 'html-css-essentials',
  title: 'HTML & CSS Essentials',
  shortDescription:
    'Master HTML5 semantics, typography, links, media, forms, CSS selectors, Box Model, Flexbox, CSS Grid, responsive media queries, and build a complete portfolio page.',
  description:
    'Learn how browsers parse semantic HTML documents and apply CSS cascade, spacing, and modern responsive layout rules inside a script-disabled sandboxed preview with automated DOM and style checks.',
  category: 'Web Development',
  difficulty: 'Beginner',
  instructor: { name: 'Elena Rostova', role: 'Principal UI Architect' },
  estimatedHours: 8,
  lessonsCount: 12,
  enrollmentCount: 15290,
  popularityScore: 95,
  publishedAt: '2026-07-22',
  coverImage: '/src/assets/images/course_frontend_cover_1796875877080.jpg',
  coverTheme: 'blue',
  primaryLanguage: 'html',
  objectives: [
    'Author accessible, semantic HTML5 document structure, headings, links, images, and forms.',
    'Style interfaces predictably using CSS rules, selectors, cascade specificity, and the Box Model.',
    'Design responsive multi-column layouts using Flexbox, CSS Grid, and @media breakpoints.',
    'Deliver a responsive personal portfolio page verified with DOM and CSS test checks.',
  ],
  prerequisites: ['No coding background required.'],
  skillsGained: ['Semantic HTML5', 'HTML Forms', 'CSS Box Model', 'Flexbox & Grid', 'Responsive Design'],
  relatedCourseIds: ['javascript-fundamentals', 'react-development'],
  projectIds: ['personal-portfolio', 'calculator-app'],
  chapters: [
    {
      id: 'hc-ch-1',
      moduleTitle: 'Module 1: Semantic HTML Foundations',
      title: 'Chapter 1: Document Structure, Text, Links & Forms',
      description: 'Structure meaningful, accessible web pages using semantic HTML5 elements.',
      lessons: [
        createStructuredLesson({
          id: 'hc-1-0',
          courseId: 'html-css-essentials',
          chapterId: 'hc-ch-1',
          title: 'Introduction to HTML',
          kind: 'lesson',
          durationMinutes: 12,
          objectives: [
            'Understand how HTML tags wrap content with opening and closing elements.',
            'Combine block-level containers and inline text elements cleanly.',
          ],
          summary:
            'HTML defines the semantic tree of a web page using nested tags such as <header>, <section>, <h1>, and <p>.',
          keyTakeaways: [
            'Most HTML elements use an opening tag <tag> and matching closing tag </tag>.',
            'Clean indentation reveals parent-child nesting at a glance.',
          ],
          commonMistakes: [
            'Forgetting to close a nested tag like </p> or </section> causes broken layouts.',
            'Using uppercase tag names instead of modern lowercase HTML5 tags.',
          ],
          sections: [
            {
              heading: 'Anatomy of an HTML Element',
              body: 'Every HTML element expresses meaning, not just visual appearance. Wrapping text in <h1> and <p> tells browsers and screen readers what role each piece of text plays.',
              codeExample: {
                language: 'html',
                filename: 'intro.html',
                code: '<section>\n  <h1>Welcome to CodeLab</h1>\n  <p>Structured markup powers every website.</p>\n</section>',
              },
            },
          ],
          question: 'Which syntax correctly creates a paragraph element in HTML5?',
          options: [
            '<p>Hello world</p>',
            '<p>Hello world<p>',
            '{p}Hello world{/p}',
            '<paragraph>Hello world</paragraph>',
          ],
          correctIndex: 0,
          explanation: 'Paragraphs open with <p> and close with </p>.',
          exerciseTitle: 'Create Your First HTML Section',
          instructions:
            'Create a <section> element containing an <h1> heading with "CodeLab" and a <p> paragraph describing your learning goal.',
          language: 'html',
          starterCode: '<section>\n  <!-- Add h1 and p tags -->\n</section>\n',
          solutionCode: '<section>\n  <h1>CodeLab</h1>\n  <p>Learning HTML5 structure from scratch.</p>\n</section>\n',
          hints: [
            'Place <h1>CodeLab</h1> inside the <section> container.',
            'Add a <p>...</p> element directly below the heading.',
            'Example:\n<section>\n  <h1>CodeLab</h1>\n  <p>Learning HTML5 structure.</p>\n</section>',
          ],
          simulatedOutput: 'Sandboxed HTML Preview rendered.',
          testCases: [
            { id: 'hc-1-0-t1', label: 'Contains <section> container', inputDescription: 'DOM <section>', expectedOutput: 'At least 1 <section>', validationType: 'dom_query', expectedValue: 'section', domCheck: { selector: 'section', minCount: 1 } },
            { id: 'hc-1-0-t2', label: 'Heading <h1> contains "CodeLab"', inputDescription: 'DOM h1', expectedOutput: 'CodeLab', validationType: 'dom_query', expectedValue: 'CodeLab', domCheck: { selector: 'h1', minCount: 1, textIncludes: 'CodeLab' } },
            { id: 'hc-1-0-t3', label: 'Contains descriptive <p> element', inputDescription: 'DOM p', expectedOutput: 'At least 1 <p>', validationType: 'dom_query', expectedValue: 'p', domCheck: { selector: 'p', minCount: 1 } },
          ],
        }),
        createStructuredLesson({
          id: 'hc-1-1',
          courseId: 'html-css-essentials',
          chapterId: 'hc-ch-1',
          title: 'Semantic HTML Landmarks',
          kind: 'lesson',
          durationMinutes: 14,
          objectives: [
            'Replace generic <div> wrappers with <header>, <main>, <article>, and <footer>.',
            'Improve keyboard and screen-reader landmark navigation.',
          ],
          summary:
            'Semantic landmarks communicate document regions to browsers, search engines, and assistive technologies.',
          keyTakeaways: [
            'Use a single <main> landmark per page for primary unique content.',
            '<article> represents self-contained content such as a lesson card or blog post.',
          ],
          commonMistakes: [
            'Nesting multiple <main> tags inside the same document.',
            'Using <div> everywhere instead of semantic landmarks.',
          ],
          sections: [
            {
              heading: 'Why Landmarks Matter',
              body: 'Screen readers build an outline from landmarks like <header>, <nav>, <main>, and <footer>. Clear landmarks make pages accessible without extra ARIA attributes.',
              codeExample: {
                language: 'html',
                filename: 'landmarks.html',
                code: '<header><h2>CodeLab</h2></header>\n<main>\n  <article>\n    <h1>Accessible Markup</h1>\n    <p>Clear structure improves usability.</p>\n  </article>\n</main>',
              },
            },
          ],
          question: 'Which HTML element identifies the primary unique content of a page?',
          options: ['<main>', '<div class="wrapper">', '<span>', '<section>'],
          correctIndex: 0,
          explanation: '<main> designates the dominant content area of the document body.',
          exerciseTitle: 'Build a Semantic Course Card',
          instructions:
            'Wrap an <article> containing an <h1> ("HTML & CSS") and <p> inside a <main> landmark, and add a <footer> below <main>.',
          language: 'html',
          starterCode: '<div>\n  <h1>HTML & CSS</h1>\n  <p>Semantic web structure.</p>\n</div>\n',
          solutionCode: '<main>\n  <article>\n    <h1>HTML & CSS</h1>\n    <p>Semantic web structure.</p>\n  </article>\n</main>\n<footer>Built with semantic HTML5</footer>\n',
          hints: [
            'Replace <div> with <main> and wrap the inner <h1> and <p> inside <article>.',
            'Add a <footer> element after </main>.',
            'Example:\n<main><article><h1>HTML & CSS</h1><p>Semantic web structure.</p></article></main><footer>Built cleanly</footer>',
          ],
          simulatedOutput: 'Sandboxed HTML Preview rendered.',
          testCases: [
            { id: 'hc-1-1-t1', label: 'Includes <main> landmark', inputDescription: 'DOM main', expectedOutput: '1 <main>', validationType: 'dom_query', expectedValue: 'main', domCheck: { selector: 'main', minCount: 1 } },
            { id: 'hc-1-1-t2', label: 'Includes nested <article> element', inputDescription: 'DOM main article', expectedOutput: '1 <article>', validationType: 'dom_query', expectedValue: 'article', domCheck: { selector: 'main article', minCount: 1 } },
            { id: 'hc-1-1-t3', label: 'Includes <footer> landmark', inputDescription: 'DOM footer', expectedOutput: '1 <footer>', validationType: 'dom_query', expectedValue: 'footer', domCheck: { selector: 'footer', minCount: 1 } },
          ],
        }),
        createStructuredLesson({
          id: 'hc-1-1b',
          courseId: 'html-css-essentials',
          chapterId: 'hc-ch-1',
          title: 'Headings, Hierarchy & Text Formatting',
          kind: 'exercise',
          durationMinutes: 14,
          objectives: [
            'Order headings logically from <h1> through <h2> and <h3> without skipping levels.',
            'Highlight emphasis cleanly with <strong> and <em> and organize bullet lists with <ul>/<li>.',
          ],
          summary:
            'Clear typographic hierarchy uses ordered heading levels, paragraphs, lists, and semantic inline emphasis.',
          keyTakeaways: [
            'Never skip heading levels just to shrink font size—use CSS for visual sizing.',
            '<ul> with <li> creates unordered bullet lists for skills or checklists.',
          ],
          commonMistakes: [
            'Using <h1> multiple times or jumping from <h1> straight to <h4>.',
            'Putting bare text inside <ul> without wrapping items in <li>.',
          ],
          sections: [
            {
              heading: 'Semantic Headings & Lists',
              body: 'A structured outline starts with one <h1> title followed by <h2> section headings and <ul> lists of <li> items.',
              codeExample: {
                language: 'html',
                filename: 'typography.html',
                code: '<article>\n  <h1>Web Curriculum</h1>\n  <h2>Core Modules</h2>\n  <ul>\n    <li><strong>HTML5</strong> semantics</li>\n    <li><em>Responsive</em> layouts</li>\n  </ul>\n</article>',
              },
            },
          ],
          question: 'Which tag emphasizes important words semantically rather than purely visually?',
          options: ['<strong>', '<big>', '<font>', '<span class="b">'],
          correctIndex: 0,
          explanation: '<strong> signals strong importance to browsers and assistive screen readers.',
          exerciseTitle: 'Structure an Outline with Headings & List',
          instructions:
            'Build an <article> with one <h1>, one <h2>, a <p> containing <strong>, and a <ul> with at least 3 <li> items.',
          language: 'html',
          starterCode: '<article>\n  <h1>Learning Path</h1>\n  <!-- Add h2, p with strong, and ul with 3 li items -->\n</article>\n',
          solutionCode: '<article>\n  <h1>Learning Path</h1>\n  <h2>Core Topics</h2>\n  <p>Focus on <strong>clean semantics</strong> first.</p>\n  <ul>\n    <li>Headings</li>\n    <li>Paragraphs</li>\n    <li>Lists</li>\n  </ul>\n</article>\n',
          hints: [
            'Add <h2>Core Topics</h2> below <h1>.',
            'Inside <p>, wrap at least one word in <strong>...</strong>.',
            'Add <ul> containing three <li> elements.',
          ],
          simulatedOutput: 'Sandboxed HTML Preview rendered.',
          testCases: [
            { id: 'hc-1-1b-t1', label: 'Contains <h1> and <h2>', inputDescription: 'DOM h1, h2', expectedOutput: 'h2 present', validationType: 'dom_query', expectedValue: 'h2', domCheck: { selector: 'article h2', minCount: 1 } },
            { id: 'hc-1-1b-t2', label: 'Uses <strong> inside paragraph', inputDescription: 'DOM p strong', expectedOutput: 'strong inside p', validationType: 'dom_query', expectedValue: 'strong', domCheck: { selector: 'p strong', minCount: 1 } },
            { id: 'hc-1-1b-t3', label: 'Contains <ul> with at least 3 <li> items', inputDescription: 'DOM ul li >= 3', expectedOutput: '3+ list items', validationType: 'dom_query', expectedValue: 'li', domCheck: { selector: 'ul li', minCount: 3 } },
          ],
        }),
        createStructuredLesson({
          id: 'hc-1-1c',
          courseId: 'html-css-essentials',
          chapterId: 'hc-ch-1',
          title: 'Links, Attributes & Accessible Images',
          kind: 'exercise',
          durationMinutes: 15,
          objectives: [
            'Create safe external and internal hyperlinks with <a href="...">.',
            'Provide descriptive alt attributes on every <img> for accessibility.',
          ],
          summary:
            'HTML attributes configure elements—such as href on anchor links and src + alt on images.',
          keyTakeaways: [
            'External links using target="_blank" should pair with rel="noopener noreferrer".',
            'Meaningful alt text describes what an image conveys when it cannot load.',
          ],
          commonMistakes: [
            'Omitting alt on <img> elements, leaving screen-reader users without context.',
            'Writing vague link text like "Click here" instead of descriptive labels.',
          ],
          sections: [
            {
              heading: 'Hyperlinks & Media',
              body: 'Links connect documents across the web via href, while images embed graphics cleanly with descriptive alt text.',
              codeExample: {
                language: 'html',
                filename: 'media.html',
                code: '<figure>\n  <img src="https://placehold.co/320x180" alt="CodeLab workspace preview">\n  <figcaption><a href="https://example.com" target="_blank" rel="noopener noreferrer">View Documentation</a></figcaption>\n</figure>',
              },
            },
          ],
          question: 'Which attribute is required on informative <img> elements for screen-reader accessibility?',
          options: ['alt', 'title', 'name', 'aria-value'],
          correctIndex: 0,
          explanation: 'The alt attribute provides text alternatives for images.',
          exerciseTitle: 'Build an Accessible Project Card',
          instructions:
            'Render a <figure> with an <img> (having both src and descriptive alt) and an <a> link whose href starts with https:// and has visible text.',
          language: 'html',
          starterCode: '<figure>\n  <!-- Add img with src & alt, and a link -->\n</figure>\n',
          solutionCode: '<figure>\n  <img src="https://placehold.co/320x180" alt="Portfolio project screenshot">\n  <figcaption>\n    <a href="https://example.com" target="_blank" rel="noopener noreferrer">Open Live Project</a>\n  </figcaption>\n</figure>\n',
          hints: [
            'Add <img src="https://placehold.co/320x180" alt="Portfolio project screenshot"> inside <figure>.',
            'Add <a href="https://example.com">Open Live Project</a>.',
            'Remember descriptive alt text and a valid https:// href attribute.',
          ],
          simulatedOutput: 'Sandboxed HTML Preview rendered.',
          testCases: [
            { id: 'hc-1-1c-t1', label: 'Image has non-empty alt attribute', inputDescription: 'DOM img[alt]', expectedOutput: 'img with alt', validationType: 'dom_query', expectedValue: 'alt', domCheck: { selector: 'img', minCount: 1, attribute: 'alt' } },
            { id: 'hc-1-1c-t2', label: 'Anchor link uses https:// href', inputDescription: 'DOM a[href]', expectedOutput: 'https://', validationType: 'dom_query', expectedValue: 'https://', domCheck: { selector: 'a', minCount: 1, attribute: 'href', expectedAttrIncludes: 'https://' } },
            { id: 'hc-1-1c-t3', label: 'Wrapped inside semantic <figure>', inputDescription: 'DOM figure', expectedOutput: '1 <figure>', validationType: 'dom_query', expectedValue: 'figure', domCheck: { selector: 'figure', minCount: 1 } },
          ],
        }),
        createStructuredLesson({
          id: 'hc-1-1d',
          courseId: 'html-css-essentials',
          chapterId: 'hc-ch-1',
          title: 'HTML Forms & Accessible Labels',
          kind: 'exercise',
          durationMinutes: 18,
          objectives: [
            'Associate <label for="..."> explicitly with <input id="..."> controls.',
            'Use native HTML input types (email, text) and required validation.',
          ],
          summary:
            'Forms collect structured user input cleanly using accessible <label>, <input>, and <button type="submit"> elements.',
          keyTakeaways: [
            'Matching label[for] and input[id] enlarges clickable hit areas and aids screen readers.',
            'Native input types like type="email" validate formatting automatically.',
          ],
          commonMistakes: [
            'Using placeholder text instead of a real <label>.',
            'Forgetting type="submit" or descriptive button text.',
          ],
          sections: [
            {
              heading: 'Accessible Form Controls',
              body: 'Every input control should pair with an explicit <label> bound via for and id attributes so assistive tools announce what each field expects.',
              codeExample: {
                language: 'html',
                filename: 'signup.html',
                code: '<form>\n  <label for="email">Work Email</label>\n  <input id="email" type="email" required>\n  <button type="submit">Join Course</button>\n</form>',
              },
            },
          ],
          question: 'Which attribute pair links a <label> to its corresponding <input>?',
          options: ['for on label + id on input', 'name on label + class on input', 'src + alt', 'href + rel'],
          correctIndex: 0,
          explanation: 'Matching <label for="x"> with <input id="x"> creates a programmatic association.',
          exerciseTitle: 'Create an Accessible Contact Form',
          instructions:
            'Create a <form> with a <label for="email">, an <input id="email" type="email" required>, and a <button type="submit">Send</button>.',
          language: 'html',
          starterCode: '<form>\n  <!-- Add label, email input, and submit button -->\n</form>\n',
          solutionCode: '<form>\n  <label for="email">Email Address</label>\n  <input id="email" type="email" required placeholder="alex@example.com">\n  <button type="submit">Send</button>\n</form>\n',
          hints: [
            'Add <label for="email">Email Address</label>.',
            'Add <input id="email" type="email" required>.',
            'Finish with <button type="submit">Send</button>.',
          ],
          simulatedOutput: 'Sandboxed HTML Preview rendered.',
          testCases: [
            { id: 'hc-1-1d-t1', label: 'Label binds to email field via for="email"', inputDescription: 'DOM label[for]', expectedOutput: 'email', validationType: 'dom_query', expectedValue: 'email', domCheck: { selector: 'form label', minCount: 1, attribute: 'for', expectedAttrIncludes: 'email' } },
            { id: 'hc-1-1d-t2', label: 'Email input uses type="email"', inputDescription: 'DOM input[type=email]', expectedOutput: 'email', validationType: 'dom_query', expectedValue: 'email', domCheck: { selector: 'form input', minCount: 1, attribute: 'type', expectedAttrIncludes: 'email' } },
            { id: 'hc-1-1d-t3', label: 'Includes submit button', inputDescription: 'DOM button[type=submit]', expectedOutput: 'submit', validationType: 'dom_query', expectedValue: 'submit', domCheck: { selector: 'form button', minCount: 1, attribute: 'type', expectedAttrIncludes: 'submit' } },
          ],
        }),
      ],
    },
    {
      id: 'hc-ch-2',
      moduleTitle: 'Module 2: Styling & Modern Layouts',
      title: 'Chapter 2: CSS Fundamentals, Selectors & Box Model',
      description: 'Style HTML elements cleanly using selectors, typography colors, and predictable box spacing.',
      lessons: [
        createStructuredLesson({
          id: 'hc-1-1e',
          courseId: 'html-css-essentials',
          chapterId: 'hc-ch-2',
          title: 'CSS Fundamentals & Properties',
          kind: 'lesson',
          durationMinutes: 14,
          objectives: [
            'Write CSS rules consisting of selectors, properties, and values inside <style>.',
            'Apply color, background-color, and font-family cleanly.',
          ],
          summary:
            'CSS controls visual presentation—typography, colors, borders, and spacing—completely separated from HTML document structure.',
          keyTakeaways: [
            'A CSS declaration always follows property: value; inside curly braces {}.',
            'Prefer readable contrast between text color and background-color.',
          ],
          commonMistakes: [
            'Omitting the semicolon ; between declarations, invalidating subsequent rules.',
            'Using color when background-color was intended.',
          ],
          sections: [
            {
              heading: 'CSS Rules & Declarations',
              body: 'A CSS rule targets elements using a selector and applies visual declarations enclosed in braces.',
              codeExample: {
                language: 'html',
                filename: 'styles.html',
                code: '<style>\n  .banner {\n    background-color: #635bff;\n    color: #ffffff;\n  }\n</style>\n<div class="banner">CodeLab CSS</div>',
              },
            },
          ],
          question: 'Which character terminates each CSS property-value declaration?',
          options: ['; (semicolon)', ': (colon)', ', (comma)', '# (hash)'],
          correctIndex: 0,
          explanation: 'Semicolons separate CSS declarations inside a rule block.',
          exerciseTitle: 'Style a Primary Callout Banner',
          instructions:
            'Style .banner with background-color: #635bff and color: #ffffff inside <style>.',
          language: 'html',
          starterCode: '<style>\n  .banner {\n    /* Set background-color and color */\n  }\n</style>\n<section class="banner">Welcome to CSS Fundamentals</section>\n',
          solutionCode: '<style>\n  .banner {\n    background-color: #635bff;\n    color: #ffffff;\n    padding: 16px;\n  }\n</style>\n<section class="banner">Welcome to CSS Fundamentals</section>\n',
          hints: [
            'Add background-color: #635bff; inside .banner { ... }.',
            'Add color: #ffffff; on the next line.',
            'Ensure every declaration ends with a semicolon.',
          ],
          simulatedOutput: 'Styled banner rendered.',
          testCases: [
            { id: 'hc-1-1e-t1', label: '.banner defines background-color #635bff', inputDescription: 'CSS .banner', expectedOutput: 'background-color: #635bff', validationType: 'dom_query', expectedValue: '#635bff', domCheck: { selector: '.banner', cssProperty: 'background-color', cssValueIncludes: '#635bff' } },
            { id: 'hc-1-1e-t2', label: '.banner sets crisp white text color', inputDescription: 'CSS .banner', expectedOutput: 'color: #ffffff', validationType: 'dom_query', expectedValue: '#ffffff', domCheck: { selector: '.banner', cssProperty: 'color', cssValueIncludes: '#fff' } },
            { id: 'hc-1-1e-t3', label: 'Contains .banner HTML element', inputDescription: 'DOM .banner', expectedOutput: '1 .banner', validationType: 'dom_query', expectedValue: '.banner', domCheck: { selector: '.banner', minCount: 1 } },
          ],
        }),
        createStructuredLesson({
          id: 'hc-1-1f',
          courseId: 'html-css-essentials',
          chapterId: 'hc-ch-2',
          title: 'CSS Selectors & Specificity',
          kind: 'exercise',
          durationMinutes: 16,
          objectives: [
            'Target elements accurately with element, .class, #id, and descendant selectors.',
            'Understand why class selectors balance reusability and predictable specificity.',
          ],
          summary:
            'CSS selectors determine which elements receive a rule set, with specificity resolving conflicts between competing selectors.',
          keyTakeaways: [
            'Class selectors (.badge) are reusable across multiple components.',
            'Specificity hierarchy: inline style > #id > .class > element tag.',
          ],
          commonMistakes: [
            'Forgetting the leading dot . on class selectors (writing badge instead of .badge).',
            'Overusing !important or #id selectors, making overrides difficult.',
          ],
          sections: [
            {
              heading: 'Combining Element & Class Selectors',
              body: 'Use .card .title to scope styles to headings inside cards without leaking onto unrelated page titles.',
              codeExample: {
                language: 'html',
                filename: 'selectors.html',
                code: '<style>\n  .pill { font-weight: 600; color: #16a34a; }\n  .card h2 { font-size: 18px; }\n</style>',
              },
            },
          ],
          question: 'Which selector has higher specificity in CSS?',
          options: ['.btn-primary', 'button', '*', 'div p'],
          correctIndex: 0,
          explanation: 'A class selector (.btn-primary) outweighs element tag selectors.',
          exerciseTitle: 'Target Badge and Card Title Selectors',
          instructions:
            'Define a .badge rule with font-weight: 600 and a descendant rule .card h2 with font-size: 20px.',
          language: 'html',
          starterCode: '<style>\n  /* Add .badge and .card h2 rules */\n</style>\n<article class="card">\n  <span class="badge">Beginner</span>\n  <h2>CSS Selectors</h2>\n</article>\n',
          solutionCode: '<style>\n  .badge {\n    font-weight: 600;\n    color: #635bff;\n  }\n  .card h2 {\n    font-size: 20px;\n  }\n</style>\n<article class="card">\n  <span class="badge">Beginner</span>\n  <h2>CSS Selectors</h2>\n</article>\n',
          hints: [
            'Write .badge { font-weight: 600; } inside <style>.',
            'Add .card h2 { font-size: 20px; } below .badge.',
            'Keep both class="card" and class="badge" in the HTML markup.',
          ],
          simulatedOutput: 'Selectors applied.',
          testCases: [
            { id: 'hc-1-1f-t1', label: '.badge defines font-weight: 600', inputDescription: 'CSS .badge', expectedOutput: 'font-weight: 600', validationType: 'dom_query', expectedValue: '600', domCheck: { selector: '.badge', cssProperty: 'font-weight', cssValueIncludes: '600' } },
            { id: 'hc-1-1f-t2', label: '.card h2 defines font-size: 20px', inputDescription: 'CSS .card h2', expectedOutput: 'font-size: 20px', validationType: 'dom_query', expectedValue: '20px', domCheck: { selector: '.card h2', cssProperty: 'font-size', cssValueIncludes: '20px' } },
            { id: 'hc-1-1f-t3', label: 'Markup includes .badge inside .card', inputDescription: 'DOM .card .badge', expectedOutput: '1 .badge', validationType: 'dom_query', expectedValue: '.badge', domCheck: { selector: '.card .badge', minCount: 1 } },
          ],
        }),
        createStructuredLesson({
          id: 'hc-1-2',
          courseId: 'html-css-essentials',
          chapterId: 'hc-ch-2',
          title: 'Mastering the CSS Box Model',
          kind: 'exercise',
          durationMinutes: 18,
          objectives: [
            'Control spacing inside vs outside borders using padding and margin.',
            'Use box-sizing: border-box for predictable element widths.',
          ],
          summary:
            'Every HTML element occupies a rectangular box composed of content, padding, border, and margin.',
          keyTakeaways: [
            'Padding creates internal breathing room inside the border; margin separates sibling elements.',
            'box-sizing: border-box keeps padding included within declared width.',
          ],
          commonMistakes: [
            'Confusing margin (outside border) with padding (inside border).',
            'Forgetting border-box sizing, causing cards to overflow containers.',
          ],
          diagramType: 'box-model',
          sections: [
            {
              heading: 'Padding, Border & Margin',
              body: 'Increasing padding pushes content away from the card border, while margin adds space between adjacent cards.',
              codeExample: {
                language: 'html',
                filename: 'card.html',
                code: '<style>\n  .card { box-sizing: border-box; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; }\n</style>',
              },
            },
          ],
          question: 'Which CSS property increases space between text and its border?',
          options: ['padding', 'margin', 'gap', 'outline'],
          correctIndex: 0,
          explanation: 'Padding creates internal space inside the element border.',
          exerciseTitle: 'Style a Balanced Card',
          instructions:
            'Update .card to include padding: 24px, margin: 16px, and border-radius: 12px.',
          language: 'html',
          starterCode: '<style>\n  .card {\n    border: 1px solid #cbd5e1;\n  }\n</style>\n<section class="card">Box Model Preview</section>\n',
          solutionCode: '<style>\n  .card {\n    padding: 24px;\n    margin: 16px;\n    border: 1px solid #cbd5e1;\n    border-radius: 12px;\n  }\n</style>\n<section class="card">Box Model Preview</section>\n',
          hints: [
            'Add padding: 24px; inside .card.',
            'Add margin: 16px; and border-radius: 12px; inside .card.',
            'Verify all CSS properties end with semicolons.',
          ],
          simulatedOutput: 'Preview updated.',
          testCases: [
            { id: 'hc-1-2-t1', label: '.card sets padding: 24px', inputDescription: 'CSS .card', expectedOutput: 'padding: 24px', validationType: 'dom_query', expectedValue: '24px', domCheck: { selector: '.card', cssProperty: 'padding', cssValueIncludes: '24px' } },
            { id: 'hc-1-2-t2', label: '.card sets margin: 16px', inputDescription: 'CSS .card', expectedOutput: 'margin: 16px', validationType: 'dom_query', expectedValue: '16px', domCheck: { selector: '.card', cssProperty: 'margin', cssValueIncludes: '16px' } },
            { id: 'hc-1-2-t3', label: '.card sets border-radius: 12px', inputDescription: 'CSS .card', expectedOutput: 'border-radius: 12px', validationType: 'dom_query', expectedValue: '12px', domCheck: { selector: '.card', cssProperty: 'border-radius', cssValueIncludes: '12px' } },
          ],
        }),
      ],
    },
    {
      id: 'hc-ch-3',
      moduleTitle: 'Module 3: Responsive Page Architecture',
      title: 'Chapter 3: Flexbox, CSS Grid, Media Queries & Portfolio',
      description: 'Build responsive multi-column user interfaces and ship a complete personal portfolio.',
      lessons: [
        createStructuredLesson({
          id: 'hc-2-1',
          courseId: 'html-css-essentials',
          chapterId: 'hc-ch-3',
          title: 'Flexbox Alignment Patterns',
          kind: 'lesson',
          durationMinutes: 16,
          objectives: [
            'Align navigation bars and toolbars cleanly with display: flex.',
            'Distribute space using justify-content, align-items, and gap.',
          ],
          summary:
            'Flexbox excels at one-dimensional rows and navigation toolbars with dynamic wrapping and clean alignment.',
          keyTakeaways: [
            'display: flex activates flex layout on direct children.',
            'gap spaces flex items evenly without extra margin hacks.',
          ],
          commonMistakes: [
            'Applying justify-content on child items instead of the flex parent container.',
            'Using margin-right on every item instead of gap.',
          ],
          sections: [
            {
              heading: 'Row Alignment & Spacing',
              body: 'Combine display: flex, justify-content: space-between, align-items: center, and gap: 16px for crisp header navigation.',
              codeExample: {
                language: 'html',
                filename: 'navbar.html',
                code: '<style>\n  .nav { display: flex; justify-content: space-between; align-items: center; gap: 16px; }\n</style>',
              },
            },
          ],
          question: 'Which property adds spacing strictly between flex items?',
          options: ['gap', 'padding', 'float', 'order'],
          correctIndex: 0,
          explanation: 'gap inserts uniform spacing between adjacent flex or grid children.',
          exerciseTitle: 'Create a Flex Toolbar',
          instructions:
            'Update .toolbar to set display: flex, justify-content: space-between, and gap: 16px.',
          language: 'html',
          starterCode: '<style>\n  .toolbar {\n    align-items: center;\n  }\n</style>\n<nav class="toolbar"><a href="#home">Home</a><a href="#courses">Courses</a></nav>\n',
          solutionCode: '<style>\n  .toolbar {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    gap: 16px;\n  }\n</style>\n<nav class="toolbar"><a href="#home">Home</a><a href="#courses">Courses</a></nav>\n',
          hints: [
            'Add display: flex; inside .toolbar.',
            'Add justify-content: space-between; and gap: 16px;.',
            'Keep at least 2 anchor links inside <nav class="toolbar">.',
          ],
          simulatedOutput: 'Flex toolbar rendered.',
          testCases: [
            { id: 'hc-2-1-t1', label: '.toolbar uses display: flex', inputDescription: 'CSS .toolbar', expectedOutput: 'display: flex', validationType: 'dom_query', expectedValue: 'flex', domCheck: { selector: '.toolbar', cssProperty: 'display', cssValueIncludes: 'flex' } },
            { id: 'hc-2-1-t2', label: '.toolbar defines gap: 16px', inputDescription: 'CSS .toolbar', expectedOutput: 'gap: 16px', validationType: 'dom_query', expectedValue: '16px', domCheck: { selector: '.toolbar', cssProperty: 'gap', cssValueIncludes: '16px' } },
            { id: 'hc-2-1-t3', label: 'Toolbar contains at least 2 links', inputDescription: 'DOM .toolbar a', expectedOutput: '2+ links', validationType: 'dom_query', expectedValue: 'a', domCheck: { selector: '.toolbar a', minCount: 2 } },
          ],
        }),
        createStructuredLesson({
          id: 'hc-2-2',
          courseId: 'html-css-essentials',
          chapterId: 'hc-ch-3',
          title: 'CSS Grid Layouts',
          kind: 'exercise',
          durationMinutes: 18,
          objectives: [
            'Create symmetrical multi-column grids using grid-template-columns and repeat().',
            'Space grid rows and columns uniformly with gap.',
          ],
          summary:
            'CSS Grid provides two-dimensional layout control for card catalogs, dashboards, and galleries.',
          keyTakeaways: [
            'The fr unit allocates proportional shares of available grid width.',
            'repeat(3, 1fr) produces three equal columns cleanly.',
          ],
          commonMistakes: [
            'Mixing fixed pixel widths with 1fr columns so grids overflow on narrower screens.',
            'Forgetting display: grid before writing grid-template-columns.',
          ],
          sections: [
            {
              heading: 'Defining Columns with repeat()',
              body: 'Use display: grid and grid-template-columns: repeat(3, 1fr) for clean multi-column card grids.',
              codeExample: {
                language: 'html',
                filename: 'grid.html',
                code: '<style>\n  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }\n</style>',
              },
            },
          ],
          question: 'Which unit represents a fraction of free space in CSS Grid?',
          options: ['fr', 'em', 'vw', 'pt'],
          correctIndex: 0,
          explanation: 'The fr unit distributes available grid track space proportionally.',
          exerciseTitle: 'Build a Three-Column Grid',
          instructions:
            'Add display: grid and grid-template-columns: repeat(3, 1fr) to .catalog with 3 item children.',
          language: 'html',
          starterCode: '<style>\n  .catalog {\n    gap: 16px;\n  }\n</style>\n<div class="catalog"><div class="item">A</div><div class="item">B</div><div class="item">C</div></div>\n',
          solutionCode: '<style>\n  .catalog {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 16px;\n  }\n</style>\n<div class="catalog"><div class="item">A</div><div class="item">B</div><div class="item">C</div></div>\n',
          hints: [
            'Add display: grid; to .catalog.',
            'Add grid-template-columns: repeat(3, 1fr);.',
            'Ensure 3 .item cards live inside .catalog.',
          ],
          simulatedOutput: '3-column CSS Grid verified.',
          testCases: [
            { id: 'hc-2-2-t1', label: '.catalog uses display: grid', inputDescription: 'CSS .catalog', expectedOutput: 'display: grid', validationType: 'dom_query', expectedValue: 'grid', domCheck: { selector: '.catalog', cssProperty: 'display', cssValueIncludes: 'grid' } },
            { id: 'hc-2-2-t2', label: 'Defines repeat(3, 1fr) columns', inputDescription: 'CSS .catalog', expectedOutput: 'repeat(3, 1fr)', validationType: 'dom_query', expectedValue: 'repeat(3, 1fr)', domCheck: { selector: '.catalog', cssProperty: 'grid-template-columns', cssValueIncludes: 'repeat(3' } },
            { id: 'hc-2-2-t3', label: 'Renders 3 grid items', inputDescription: 'DOM .catalog .item', expectedOutput: '3 items', validationType: 'dom_query', expectedValue: '.item', domCheck: { selector: '.catalog .item', minCount: 3 } },
          ],
        }),
        createStructuredLesson({
          id: 'hc-2-3',
          courseId: 'html-css-essentials',
          chapterId: 'hc-ch-3',
          title: 'Responsive Design & Media Queries',
          kind: 'exercise',
          durationMinutes: 18,
          objectives: [
            'Adapt multi-column grids for mobile viewports using @media breakpoints.',
            'Use fluid widths like max-width: 100% to prevent horizontal overflow.',
          ],
          summary:
            'Responsive web design adapts layouts seamlessly across desktops, tablets, and mobile phones using relative units and @media rules.',
          keyTakeaways: [
            '@media (max-width: 768px) targets tablet and smartphone screen widths.',
            'max-width: 100% keeps containers and images from overflowing small screens.',
          ],
          commonMistakes: [
            'Setting fixed px widths like width: 900px on containers without max-width: 100%.',
            'Placing @media rules above default desktop rules where specificity order overrides them.',
          ],
          sections: [
            {
              heading: 'Responsive Breakpoints',
              body: 'Start with fluid containers and add a @media (max-width: 768px) rule to stack columns vertically on narrow screens.',
              codeExample: {
                language: 'html',
                filename: 'responsive.html',
                code: '<style>\n  .layout { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; max-width: 100%; }\n  @media (max-width: 768px) {\n    .layout { grid-template-columns: 1fr; }\n  }\n</style>',
              },
            },
          ],
          question: 'When does @media (max-width: 768px) apply its styles?',
          options: ['When viewport width is 768px or narrower', 'Only on screens wider than 768px', 'Only when printing', 'Only on dark mode'],
          correctIndex: 0,
          explanation: 'max-width: 768px matches viewports up to 768 pixels wide.',
          exerciseTitle: 'Add Mobile Breakpoint to Responsive Grid',
          instructions:
            'Configure .layout with display: grid and a @media (max-width: 768px) rule collapsing grid-template-columns to 1fr.',
          language: 'html',
          starterCode: '<style>\n  .layout {\n    display: grid;\n    grid-template-columns: repeat(2, 1fr);\n    gap: 16px;\n  }\n  /* Add @media (max-width: 768px) rule below */\n</style>\n<section class="layout"><div>Sidebar</div><div>Main Content</div></section>\n',
          solutionCode: '<style>\n  .layout {\n    display: grid;\n    grid-template-columns: repeat(2, 1fr);\n    gap: 16px;\n    max-width: 100%;\n  }\n  @media (max-width: 768px) {\n    .layout {\n      grid-template-columns: 1fr;\n    }\n  }\n</style>\n<section class="layout"><div>Sidebar</div><div>Main Content</div></section>\n',
          hints: [
            'Keep display: grid on .layout.',
            'Add @media (max-width: 768px) { .layout { grid-template-columns: 1fr; } }.',
            'Also add max-width: 100%; to .layout.',
          ],
          simulatedOutput: 'Responsive breakpoint verified.',
          testCases: [
            { id: 'hc-2-3-t1', label: '.layout uses display: grid', inputDescription: 'CSS .layout', expectedOutput: 'display: grid', validationType: 'dom_query', expectedValue: 'grid', domCheck: { selector: '.layout', cssProperty: 'display', cssValueIncludes: 'grid' } },
            { id: 'hc-2-3-t2', label: 'Includes @media rule collapsing columns to 1fr', inputDescription: 'CSS @media', expectedOutput: '@media ... 1fr', validationType: 'dom_query', expectedValue: '1fr', domCheck: { selector: '@media', cssProperty: 'grid-template-columns', cssValueIncludes: '1fr' } },
            { id: 'hc-2-3-t3', label: 'Includes 2 layout panels inside .layout', inputDescription: 'DOM .layout div', expectedOutput: '2 panels', validationType: 'dom_query', expectedValue: 'div', domCheck: { selector: '.layout div', minCount: 2 } },
          ],
        }),
        createStructuredLesson({
          id: 'hc-2-4',
          courseId: 'html-css-essentials',
          chapterId: 'hc-ch-3',
          title: 'Final Project: Personal Portfolio Website',
          kind: 'challenge',
          durationMinutes: 25,
          objectives: [
            'Combine semantic HTML landmarks, accessible navigation, CSS Grid, and responsive styling.',
            'Build a polished developer portfolio page ready for showcase.',
          ],
          summary:
            'Apply every concept in the course—semantic landmarks, header navigation, Flexbox/Grid project cards, and responsive styling—into a complete portfolio layout.',
          keyTakeaways: [
            'Great portfolios pair clear semantic landmarks with balanced spacing and project cards.',
            'Always test layouts both in wide desktop viewports and narrow mobile rules.',
          ],
          commonMistakes: [
            'Leaving out semantic <header> or <main> wrappers in final multi-section pages.',
            'Forgetting card padding or grid gaps so project cards collide visually.',
          ],
          sections: [
            {
              heading: 'Capstone Portfolio Architecture',
              body: 'Structure your page with <header> containing a flex <nav>, <main> introducing your work and a CSS Grid of <article class="project-card"> items, and a clean <footer>.',
              codeExample: {
                language: 'html',
                filename: 'portfolio.html',
                code: '<header><nav class="nav"><strong>Alex</strong><a href="#projects">Projects</a></nav></header>\n<main><section class="projects-grid"><article class="project-card"><h3>Task App</h3></article></section></main>',
              },
            },
          ],
          question: 'Which combination best suits a portfolio header and its 3-card project showcase?',
          options: [
            'Flexbox for the header nav + CSS Grid for the project cards',
            'HTML tables for everything',
            'Absolute positioning for every paragraph',
            'Inline styles only',
          ],
          correctIndex: 0,
          explanation: 'Flexbox aligns 1D navigation bars effortlessly while CSS Grid organizes 2D project card grids.',
          exerciseTitle: 'Ship Your Portfolio Landing Page',
          instructions:
            'Build a portfolio with <header>, <nav class="nav"> (display: flex), <main>, a .projects-grid (display: grid, gap: 16px) containing at least 2 <article class="project-card"> elements, and <footer>.',
          language: 'html',
          starterCode: '<style>\n  .nav {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n  }\n  .projects-grid {\n    /* Enable display: grid and gap: 16px */\n  }\n  .project-card {\n    padding: 16px;\n    border: 1px solid #cbd5e1;\n    border-radius: 12px;\n  }\n</style>\n<header>\n  <nav class="nav"><strong>Developer Portfolio</strong><a href="#work">Projects</a></nav>\n</header>\n<main>\n  <h1>Hi, I build accessible web apps.</h1>\n  <section id="work" class="projects-grid">\n    <article class="project-card"><h2>Weather App</h2><p>Responsive forecast UI.</p></article>\n    <!-- Add a second project-card -->\n  </section>\n</main>\n<footer>Portfolio by CodeLab Learner</footer>\n',
          solutionCode: '<style>\n  .nav {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n  }\n  .projects-grid {\n    display: grid;\n    grid-template-columns: repeat(2, 1fr);\n    gap: 16px;\n  }\n  .project-card {\n    padding: 16px;\n    border: 1px solid #cbd5e1;\n    border-radius: 12px;\n  }\n</style>\n<header>\n  <nav class="nav"><strong>Developer Portfolio</strong><a href="#work">Projects</a></nav>\n</header>\n<main>\n  <h1>Hi, I build accessible web apps.</h1>\n  <section id="work" class="projects-grid">\n    <article class="project-card"><h2>Weather App</h2><p>Responsive forecast UI.</p></article>\n    <article class="project-card"><h2>Task Tracker</h2><p>Accessible productivity board.</p></article>\n  </section>\n</main>\n<footer>Portfolio by CodeLab Learner</footer>\n',
          hints: [
            'Add display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; inside .projects-grid.',
            'Add a second <article class="project-card"> inside .projects-grid.',
            'Keep <header>, <main>, and <footer> landmarks intact.',
          ],
          simulatedOutput: 'Portfolio website verified.',
          testCases: [
            { id: 'hc-2-4-t1', label: 'Header nav uses Flexbox', inputDescription: 'CSS .nav', expectedOutput: 'display: flex', validationType: 'dom_query', expectedValue: 'flex', domCheck: { selector: '.nav', cssProperty: 'display', cssValueIncludes: 'flex' } },
            { id: 'hc-2-4-t2', label: '.projects-grid uses CSS Grid', inputDescription: 'CSS .projects-grid', expectedOutput: 'display: grid', validationType: 'dom_query', expectedValue: 'grid', domCheck: { selector: '.projects-grid', cssProperty: 'display', cssValueIncludes: 'grid' } },
            { id: 'hc-2-4-t3', label: 'Contains >= 2 .project-card articles inside <main>', inputDescription: 'DOM main .project-card', expectedOutput: '2+ cards', validationType: 'dom_query', expectedValue: '.project-card', domCheck: { selector: 'main .project-card', minCount: 2 } },
            { id: 'hc-2-4-t4', label: 'Includes semantic <footer>', inputDescription: 'DOM footer', expectedOutput: '1 <footer>', validationType: 'dom_query', expectedValue: 'footer', domCheck: { selector: 'footer', minCount: 1 } },
          ],
        }),
      ],
    },
  ],
};

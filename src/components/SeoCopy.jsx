import './SeoCopy.css';

/**
 * Short, plain-language summaries shown at the foot of each page. Write these
 * for visitors first: name each service or place once where it fits, and do
 * not list keyword variations or town names (that reads as keyword stuffing
 * to search engines and to people).
 */
const blocks = {
  brand: {
    title: 'About NexCrest IT LLP',
    body: [
      'NexCrest IT LLP is a software development company based in Kozhikode, Kerala. We design and build custom software, websites, mobile apps, ERP and CRM systems and AI tools for businesses that have outgrown spreadsheets and off-the-shelf software.',
      'We work with clients across Kerala, including Kannur, Kozhikode and Kochi, as well as the rest of India and businesses in Dubai, the UAE and Saudi Arabia.',
    ],
  },
  locations: {
    title: 'Working with clients in Kerala, India and the Middle East',
    body: [
      'Our team is based in Kozhikode and works with businesses across Kerala and the rest of India, as well as clients in Dubai, the wider UAE and Saudi Arabia.',
    ],
  },
  software: {
    title: 'Custom software development',
    body: [
      'Every business runs a little differently. We start by understanding how your team works today, then build software around that process instead of forcing you into a generic tool. Projects range from a single internal dashboard to a complete business management system.',
      'After launch we stay on for maintenance, improvements and support, so the software keeps up as your business grows.',
    ],
  },
  web: {
    title: 'Website and web application development',
    body: [
      'We build fast, responsive websites for companies, schools, clinics and online stores, with clean structure and on-page SEO built in from the start. For e-commerce we handle product catalogues, payments and order management.',
      'When a website is not enough, we build web applications: customer and staff portals, admin panels, SaaS products and integrations with the tools you already use through APIs.',
    ],
  },
  mobile: {
    title: 'Mobile app development',
    body: [
      'We build Android and iOS apps, usually with Flutter so one codebase serves both platforms. Typical projects include customer apps, booking and delivery apps, field staff and technician apps, and mobile companions to an existing ERP or CRM.',
    ],
  },
  erp: {
    title: 'ERP software',
    body: [
      'Our ERP systems bring sales, purchasing, inventory, accounts and HR into one place, with dashboards that show how the business is doing at a glance. We tailor them to your industry, whether that is trading, manufacturing, construction, retail, service centres or education, and they support multiple branches and companies.',
    ],
  },
  crm: {
    title: 'CRM software',
    body: [
      'A CRM helps your sales team track every lead from first enquiry to closed deal. Ours can pull in leads from Facebook, Instagram and WhatsApp automatically, assign them to the right person, and remind your team to follow up, with reports for managers on what is converting.',
    ],
  },
  ai: {
    title: 'AI solutions for business',
    body: [
      'We help businesses put AI to practical use: chatbots that answer customer questions on your website or WhatsApp, assistants that draft reports from your data, and automations that review sales calls or sort incoming requests. We connect large language models to your own systems so the answers are based on your information.',
    ],
  },
  automation: {
    title: 'Business process automation',
    body: [
      'Many teams lose hours to repetitive work such as copying data between systems, preparing invoices and chasing approvals. We map those workflows and automate them, so routine tasks happen on their own and your people can focus on work that needs them.',
    ],
  },
  seo: {
    title: 'SEO and digital marketing',
    body: [
      'A good website still needs to be found. We offer technical and on-page SEO, local SEO and Google Business Profile optimisation, and paid campaigns on Google and Meta, with reporting that ties the work back to enquiries and sales.',
    ],
  },
  accounting: {
    title: 'Accounting and billing software',
    body: [
      'Our accounting software covers invoicing and billing, purchases, expenses, GST and VAT, and the reports your accountant needs, including profit and loss, balance sheet and cash flow. It can run on its own or as part of a wider ERP.',
    ],
  },
  education: {
    title: 'School and institute management software',
    body: [
      'Our school and institute ERP handles admissions, attendance, fees, timetables, staff and transport, with a mobile app that keeps parents informed. Training institutes and colleges use the same platform to manage courses, batches and students.',
    ],
  },
  industry: {
    title: 'Software for your industry',
    body: [
      'Alongside our ready-made products, we build industry-specific systems: material and cost tracking for construction companies, stock, purchasing and point-of-sale tools for trading and retail businesses, appointment and patient management for clinics, and job card and repair tracking for service centres.',
    ],
  },
  tech: {
    title: 'Technology and design',
    body: [
      'We choose tools that suit each project and that your team can maintain: React for web interfaces, Flutter for mobile apps, and Laravel, PHP or Python with MySQL on the server, hosted in the cloud. Every product starts with UI and UX design and clickable prototypes in Figma, so you can see and test it before development begins.',
    ],
  },
  startups: {
    title: 'For startups and growing businesses',
    body: [
      'For startups we build a focused first version (an MVP) quickly, so you can test your idea with real users, then grow it into a full product. Established companies work with us as a long-term technology partner, with a dedicated team that knows their systems.',
    ],
  },
  hire: {
    title: 'Work with our team',
    body: [
      'Whether you need a complete project delivered or developers to extend your own team, tell us what you are trying to achieve and we will suggest the right approach.',
    ],
  },
};

const SeoCopy = ({ topics = [] }) => (
  <section className="seo-copy">
    {topics.map((topic) => {
      const block = blocks[topic];
      if (!block) return null;
      return (
        <article className="seo-copy-block" key={topic}>
          <h2>{block.title}</h2>
          {block.body.map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
        </article>
      );
    })}
  </section>
);

export default SeoCopy;

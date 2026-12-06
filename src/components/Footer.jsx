const links = [
  { label: "GitHub", href: "https://github.com/GeetanshuPatil" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/geetanshu-patil-923637375/" },
  { label: "Email", href: "mailto:geetanshupatil2004@gmail.com" },
];

const Footer = () => (
  <footer className="border-t border-line px-5 py-8">
    <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
      <p>© {new Date().getFullYear()} Geetanshu Patil. All rights reserved.</p>
      <div className="flex gap-6">
        {links.map((l) => (
          <a key={l.label} href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="hover:text-accent transition-colors">
            {l.label}
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;

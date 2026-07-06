import { Logo } from "./Logo";
import { Container } from "./ui";

const columns = [
  {
    title: "Product",
    links: ["Unified inbox", "AI agents", "CRM", "Marketing", "Pricing"],
  },
  {
    title: "Company",
    links: ["About", "Customers", "Careers", "Blog", "Contact"],
  },
  {
    title: "Resources",
    links: ["Docs", "API", "Integrations", "Security", "Status"],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-line pt-16 pb-10">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-[14.5px] leading-relaxed text-muted">
              Every conversation, every channel, every lead — in one system. One
              place to reach customers, run the team, and close.
            </p>
            <p className="mt-6 text-[13px] text-faint">base360.ai</p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-[13px] font-semibold uppercase tracking-wider text-faint">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-[14.5px] text-muted transition-colors hover:text-fg"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 sm:flex-row">
          <p className="text-[13px] text-faint">
            © {new Date().getFullYear()} Base360. One system for every conversation.
          </p>
          <div className="flex items-center gap-6 text-[13px] text-faint">
            <a href="#" className="transition-colors hover:text-fg">
              Privacy
            </a>
            <a href="#" className="transition-colors hover:text-fg">
              Terms
            </a>
            <a href="#" className="transition-colors hover:text-fg">
              Security
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-nothing-border">
      <div className="container px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="font-display text-lg tracking-system">PORTFOLIO.XZETT.ME</span>
            <span className="font-mono text-xs text-muted-foreground">
              v2.0.26
            </span>
          </div>

          <div className="font-mono text-xs text-muted-foreground text-center sm:text-right">
            <p suppressHydrationWarning>© {currentYear} KAUNG KHANT MG MG. ALL RIGHTS RESERVED.</p>
            <p className="mt-1">DESIGNED WITH NOTHING OS AESTHETICS.</p>
          </div>
        </div>

        {/* Barcode */}
        <div className="mt-8 barcode" />
      </div>
    </footer>
  );
};

export default Footer;

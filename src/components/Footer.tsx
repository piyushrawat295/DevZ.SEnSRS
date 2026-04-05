import { Code2, Github, Twitter, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="footer grid grid-cols-1 md:grid-cols-4 gap-8 bg-base-300 text-base-content p-10 border-t-2 border-base-content">
      <aside>
        <div className="w-12 h-12 bg-primary flex items-center justify-center text-primary-content border border-base-content shadow-[2px_2px_0_0_var(--color-base-content)] rounded-box mb-2">
          <Code2 size={24} />
        </div>
        <p className="font-bold text-xl">
          DevZ.SEnSRS
        </p>
        <p className="max-w-xs font-medium">
          A specialized team of software engineers and data analysts building modern digital solutions.
        </p>
        <div className="flex gap-4 mt-4">
          <a href="#" className="btn btn-square btn-outline btn-sm shadow-[2px_2px_0_0_var(--color-base-content)]"><Twitter size={16} /></a>
          <a href="#" className="btn btn-square btn-outline btn-sm shadow-[2px_2px_0_0_var(--color-base-content)]"><Github size={16} /></a>
          <a href="#" className="btn btn-square btn-outline btn-sm shadow-[2px_2px_0_0_var(--color-base-content)]"><Linkedin size={16} /></a>
        </div>
      </aside>
      <nav>
        <h6 className="footer-title">Services</h6>
        <a href="#" className="link link-hover font-medium">Data Analytics</a>
        <a href="#" className="link link-hover font-medium">Web Development</a>
        <a href="#" className="link link-hover font-medium">Mobile Apps</a>
        <a href="#" className="link link-hover font-medium">UI/UX Design</a>
      </nav>
      <nav>
        <h6 className="footer-title">Company</h6>
        <a href="#about" className="link link-hover font-medium">About Us</a>
        <a href="#projects" className="link link-hover font-medium">Our Work</a>
        <a href="#team" className="link link-hover font-medium">Team</a>
        <a href="#contact" className="link link-hover font-medium">Contact</a>
      </nav>
      <nav>
        <h6 className="footer-title">Legal</h6>
        <a href="#" className="link link-hover font-medium">Terms of Service</a>
        <a href="#" className="link link-hover font-medium">Privacy Policy</a>
      </nav>
    </footer>
  );
}

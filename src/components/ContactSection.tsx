import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Send, Loader2, AlertCircle, CheckCircle } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setSubmitStatus('error');
      setErrorMessage('Error: All fields are required');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setSubmitStatus('error');
      setErrorMessage('Error: Invalid email format');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      const response = await fetch("https://dawn-waterfall-a302.kaungkhant12359.workers.dev/send", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `Portfolio Message from ${formData.name}`,
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || 'Failed to send email');
      }

      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } catch (error: any) {
      console.error('Error sending email:', error);
      setSubmitStatus('error');
      setErrorMessage(error?.message || 'Error: Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-16 relative">
      <div className="container px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-2 h-2 rounded-full bg-nothing-red" />
            <span className="font-mono text-xs text-muted-foreground tracking-widest uppercase">
              Comm_Link
            </span>
          </div>
          <h2 className="font-custom text-3xl sm:text-4xl text-foreground tracking-wide mt-4">
            CONTACT
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* CLI Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-7 glass-panel p-5 sm:p-6 flex flex-col"
          >
            <div className="flex items-center gap-3 mb-4 pb-3 border-b border-nothing-border">
              <span className="font-mono text-xs text-nothing-red">$</span>
              <span className="font-mono text-xs text-muted-foreground">
                ./send_message.sh
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-4">
                <div>
                  <label className="font-mono text-xs text-muted-foreground block mb-1.5">
                    --name=
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    disabled={isSubmitting}
                    className="w-full terminal-input py-1.5 text-sm border-b border-neutral-800 disabled:opacity-50"
                    placeholder="your_name"
                  />
                </div>

                <div>
                  <label className="font-mono text-xs text-muted-foreground block mb-1.5">
                    --email=
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    disabled={isSubmitting}
                    className="w-full terminal-input py-1.5 text-sm border-b border-neutral-800 disabled:opacity-50"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="font-mono text-xs text-muted-foreground block mb-1.5">
                    --message=
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    disabled={isSubmitting}
                    className="w-full terminal-input py-1.5 text-sm h-24 border-b border-neutral-800 resize-none disabled:opacity-50"
                    placeholder="your_message_here"
                  />
                </div>
              </div>

              <div className="space-y-3 pt-2">
                {submitStatus === 'success' && (
                  <div className="flex items-center gap-2 p-2.5 bg-emerald-500/10 border border-emerald-500/30 rounded text-emerald-400 font-mono text-xs">
                    <CheckCircle className="w-4 h-4" />
                    <span>[OK] Message transmitted successfully.</span>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="flex items-center gap-2 p-2.5 bg-nothing-red/10 border border-nothing-red/30 rounded text-nothing-red font-mono text-xs">
                    <AlertCircle className="w-4 h-4" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="hw-button w-full flex items-center justify-center gap-3 py-2.5 px-4 text-xs tracking-widest group disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <span className={submitStatus === 'success' ? "text-emerald-400" : "text-foreground"}>
                    {isSubmitting ? "TRANSMITTING..." : submitStatus === 'success' ? "MESSAGE_SENT()" : "EXECUTE_SEND()"}
                  </span>
                  {isSubmitting ? (
                    <Loader2 className="w-4 h-4 animate-spin text-nothing-red" />
                  ) : (
                    <Send className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${submitStatus === 'success' ? "text-emerald-400" : "text-nothing-red"
                      }`} />
                  )}
                </motion.button>
              </div>
            </form>
          </motion.div>

          {/* Connection Links */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-5 flex flex-col justify-between gap-5"
          >
            <div className="glass-panel p-5">
              <span className="font-mono text-xs text-muted-foreground block mb-3">
                // EXTERNAL_LINKS
              </span>

              <div className="space-y-2.5">
                <a
                  href="https://github.com/Irrfan47"
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="flex items-center gap-3 px-3.5 py-2.5 border border-nothing-border hover:border-nothing-red transition-colors group hoverable"
                >
                  <Github className="w-5 h-5 shrink-0 text-foreground group-hover:text-nothing-red transition-colors" />
                  <div className="flex-1 min-w-0">
                    <span className="font-mono text-sm text-foreground block">
                      github.com/Irrfan47
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      Source repositories
                    </span>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground group-hover:text-nothing-red">
                    &gt;
                  </span>
                </a>

                <a
                  href="https://www.linkedin.com/in/kaung-khant-mg-mg-26a98821a/"
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="flex items-center gap-3 px-3.5 py-2.5 border border-nothing-border hover:border-nothing-red transition-colors group hoverable"
                >
                  <Linkedin className="w-5 h-5 shrink-0 text-foreground group-hover:text-nothing-red transition-colors" />
                  <div className="flex-1 min-w-0">
                    <span className="font-mono text-sm text-foreground block">
                      linkedin.com/in/kaung-khant...
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      Professional Network
                    </span>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground group-hover:text-nothing-red">
                    &gt;
                  </span>
                </a>

                <a
                  href="mailto:kaungkhant12359@gmail.com"
                  className="flex items-center gap-3 px-3.5 py-2.5 border border-nothing-border hover:border-nothing-red transition-colors group hoverable"
                >
                  <Mail className="w-5 h-5 shrink-0 text-foreground group-hover:text-nothing-red transition-colors" />
                  <div className="flex-1 min-w-0">
                    <span className="font-mono text-sm text-foreground block">
                      kaungkhant12359@gmail.com
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      Direct transmission
                    </span>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground group-hover:text-nothing-red">
                    &gt;
                  </span>
                </a>

                <a
                  href="https://wa.me/971589381058"
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="flex items-center gap-3 px-3.5 py-2.5 border border-nothing-border hover:border-nothing-red transition-colors group hoverable"
                >
                  <SiWhatsapp className="w-5 h-5 shrink-0 text-foreground group-hover:text-nothing-red transition-colors" />
                  <div className="flex-1 min-w-0">
                    <span className="font-mono text-sm text-foreground block">
                      +971 58 938 1058
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      WhatsApp Chat
                    </span>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground group-hover:text-nothing-red">
                    &gt;
                  </span>
                </a>
              </div>
            </div>

            {/* System Status */}
            <div className="glass-panel p-5">
              <span className="font-mono text-xs text-muted-foreground block mb-3">
                // SYSTEM_STATUS
              </span>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between font-mono">
                  <span className="text-muted-foreground">AVAILABILITY</span>
                  <span className="text-emerald-400">OPEN FOR WORK</span>
                </div>
                <div className="flex items-center justify-between font-mono">
                  <span className="text-muted-foreground">PREFERRED_STACK</span>
                  <span className="text-foreground">React / TypeScript / Node.js</span>
                </div>
                <div className="flex items-center justify-between font-mono">
                  <span className="text-muted-foreground">WORK_MODE</span>
                  <span className="text-foreground">Remote / On-site</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

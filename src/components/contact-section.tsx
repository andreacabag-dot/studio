import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ContactForm } from "./contact-form";

export function ContactSection() {
  return (
    <section id="contact" className="w-full py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-2xl">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">Get In Touch</h2>
              <p className="md:text-xl/relaxed text-muted-foreground">
                Have a question or want to work together? Fill out the form below.
              </p>
            </div>
            <ContactForm />
        </div>
      </div>
    </section>
  );
}

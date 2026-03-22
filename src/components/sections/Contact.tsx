"use client";

import { SectionWrapper } from "@/components/SectionWrapper";
import { Mail, Github, Linkedin, Send } from "lucide-react";
import { useForm } from "react-hook-form";

export const Contact = () => {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data: any) => {
    try {
      const response = await fetch("https://formsubmit.co/ajax/pandeyheramb2005g@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          message: data.message,
          _subject: "New Contact Form Submission from Portfolio!"
        })
      });
      
      if (response.ok) {
        alert("Message sent successfully!");
        reset(); // Clear the form
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
       console.error("Form submission error:", error);
       alert("Something went wrong. Please try again.");
    }
  };

  return (
    <SectionWrapper id="contact" className="pb-24">
      <div className="bg-muted/30 border border-border rounded-3xl p-8 md:p-12 relative overflow-hidden">
        <div className="absolute -top-[100px] -right-[100px] w-64 h-64 bg-primary/20 blur-[100px] rounded-full poiter-events-none" />
        
        <div className="grid md:grid-cols-2 gap-12 relative z-10">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Let's connect</h2>
            <p className="text-muted-foreground text-lg max-w-md">
              Whether you have a question, a project in mind, or just want to say hi, I'll try my best to get back to you!
            </p>

            <div className="space-y-4 pt-4">
              <a href="mailto:pandeyheramb2005g@gmail.com" className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors">
                <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center bg-background">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium">Email Me</p>
                  <p className="text-foreground">pandeyheramb2005g@gmail.com</p>
                </div>
              </a>

              <div className="flex gap-4 pt-4">
                <a href="https://github.com/heramb8962" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-border flex items-center justify-center bg-background hover:border-primary hover:text-primary transition-colors">
                  <Github className="w-5 h-5" />
                </a>
                <a href="https://linkedin.com/in/heramb8" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-border flex items-center justify-center bg-background hover:border-primary hover:text-primary transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1">
              <input
                {...register("name", { required: true })}
                placeholder="Your Name"
                className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
              />
              {errors.name && <span className="text-red-500 text-xs pl-1">Name is required</span>}
            </div>
            
            <div className="space-y-1">
              <input
                {...register("email", { required: true, pattern: /^\S+@\S+$/i })}
                placeholder="Your Email"
                className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
              />
              {errors.email && <span className="text-red-500 text-xs pl-1">Valid email is required</span>}
            </div>
            
            <div className="space-y-1">
              <textarea
                {...register("message", { required: true })}
                placeholder="Your Message..."
                rows={4}
                className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow resize-none"
              />
              {errors.message && <span className="text-red-500 text-xs pl-1">Message is required</span>}
            </div>

            <button 
              disabled={isSubmitting}
              type="submit" 
              className="w-full bg-primary hover:bg-primary-dark text-background font-medium rounded-lg py-3 mt-4 flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Sending..." : "Send Message"} <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      </div>
    </SectionWrapper>
  );
};

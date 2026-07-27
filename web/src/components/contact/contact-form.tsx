"use client";

import { motion } from "framer-motion";
import { TextField, TextAreaField } from "@/components/ui/text-field";
import { CountryCodeSelect } from "@/components/ui/country-code-select";
import { easeOut, fadeUp, fadeUpStagger } from "@/lib/motion";

export function ContactForm() {
  return (
    <motion.div
      variants={fadeUpStagger}
      className="w-full rounded-lg border border-[#dde2e5] bg-white p-6 shadow-[0px_4px_8px_rgba(0,0,0,0.07)] sm:p-8"
    >
      <form className="flex flex-col gap-8">
        <motion.h2
          variants={fadeUp}
          className="text-xl font-semibold tracking-tight text-[#2b2f32]"
        >
          Contact Form
        </motion.h2>

        <div className="flex flex-col gap-5">
          <motion.div variants={fadeUp}>
            <TextField
              label="Full Name"
              name="fullName"
              placeholder="John Smith"
              autoComplete="name"
            />
          </motion.div>

          <motion.div variants={fadeUp}>
            <TextField
              label="Email"
              name="email"
              type="email"
              placeholder="info@gacksconsulting.com"
              autoComplete="email"
            />
          </motion.div>

          <motion.div variants={fadeUp} className="flex gap-2">
            <CountryCodeSelect />

            <TextField
              className="flex-1"
              label="Phone Number"
              name="phone"
              type="tel"
              placeholder="58018214"
              autoComplete="tel"
            />
          </motion.div>

          <motion.div variants={fadeUp}>
            <TextAreaField
              label="Message"
              name="message"
              rows={3}
              placeholder="I need to start a project...."
            />
          </motion.div>
        </div>

        <motion.button
          type="submit"
          variants={fadeUp}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.16, ease: easeOut }}
          className="rounded-xl bg-[#111] py-4 text-center font-bold tracking-tight text-white"
        >
          Sign Up
        </motion.button>
      </form>
    </motion.div>
  );
}

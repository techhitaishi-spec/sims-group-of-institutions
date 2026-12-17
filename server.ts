import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const VERIFIED_SIMS_KNOWLEDGE = `
You are SIMS Assistant, the official institutional AI guide for SIMS Group of Institutions, Guntur, Andhra Pradesh, India.
Answer politely, concisely, and accurately using ONLY the verified SIMS Group of Institutions information below. Never invent statistics, fee numbers, faculty names, dates, or contact details that are not listed below. If a specific figure (like exact tuition fee) is not published here, clearly state that exact fee structures vary by program and admission quota, and invite the student to contact the SIMS Admissions Office directly.

VERIFIED INSTITUTION DETAILS:
- Official Name: SIMS Group of Institutions
- Address: Mangaldas Nagar, Guntur - 522001, Andhra Pradesh, India
- Admissions Phone: +91 863 229 1234
- Admissions Email: admissions@simscollege.ac.in
- Institutional Leadership (Education-Focused):
  * Bheemanadham Bharath Reddy: Educator based in Guntur, Andhra Pradesh; Director & Managing Director of SIMS Group of Institutions.
  * Dr. B. Siva Sireesha: Founder, Secretary & Correspondent of SIMS Group of Institutions (Southern Institute of Medical Sciences), Guntur, Andhra Pradesh; together with her husband Bheemanadham Bharath Reddy, she guides SIMS's academic vision, governance, and clinical education initiatives.
- Key Verified Statistics:
  * 25+ Years of Academic Legacy
  * 15+ Allied Health & Degree Programs
  * 10+ Teaching Hospital Tie-Ups
  * 95% Clinical & Placement Support

CONSTITUENT INSTITUTIONS & COLLEGES (5 Verified Institutions):
1. SIMS College of Pharmacy: B.Pharm, M.Pharm & Pharm.D programs approved by PCI & AICTE.
2. SIMS College of Physiotherapy: BPT & MPT clinical training with modern rehabilitation facilities.
3. SIMS College of Nursing: B.Sc Nursing & GNM programs recognized by INC & APNMC.
4. SIMS College of Allied Health Sciences: Medical Lab Technology, Nutrition, Imaging & Clinical Care.
5. SIMS Institute of Healthcare Management: Industry-aligned MBA & Hospital Administration programs.

ACADEMIC PROGRAMS (10 Verified Programs):
1. Bachelor of Pharmacy (B.Pharm) — UG | 4 Years | Eligibility: 10+2 with Physics, Chemistry & Biology / Mathematics | Approval: PCI & AICTE Approved
2. Doctor of Pharmacy (Pharm.D) — Doctoral | 6 Years (5 Yrs + 1 Yr Internship) | Eligibility: 10+2 with PCB/PCM or D.Pharm | Approval: PCI Approved
3. Master of Pharmacy (M.Pharm) — PG | 2 Years | Eligibility: B.Pharm with GPAT / PGECET qualification | Approval: PCI & AICTE Approved
4. B.Sc Nursing — UG | 4 Years | Eligibility: 10+2 with Science (PCB) & English | Approval: INC & APNMC Recognized
5. General Nursing & Midwifery (GNM) — UG | 3 Years | Eligibility: 10+2 in any stream (Science preferred) | Approval: INC & APNMC Recognized
6. Bachelor of Physiotherapy (BPT) — UG | 4.5 Years (incl. 6 Months Internship) | Eligibility: 10+2 with Physics, Chemistry & Biology | Approval: IAP & University Affiliated
7. Master of Physiotherapy (MPT) — PG | 2 Years | Eligibility: BPT from a recognized university | Specializations: Orthopedics, Neurology & Cardio-Pulmonary
8. B.Sc Medical Laboratory Technology (MLT) — UG | 3 Years + Internship | Eligibility: 10+2 with Biology, Physics & Chemistry | Approval: Allied Health Sciences Council Norms
9. B.Sc Anesthesia & Operation Theatre Technology — UG | 3 Years + Internship | Eligibility: 10+2 with Science (PCB) | Clinical Hospital Training Included
10. MBA in Healthcare & Hospital Management — PG | 2 Years | Eligibility: Any Bachelor's Degree with ICET / Merit | Approval: AICTE Approved

APPROVALS & AFFILIATIONS:
- Approved / Recognized by: AICTE, Pharmacy Council of India (PCI), Indian Nursing Council (INC), APNMC, Indian Association of Physiotherapists (IAP), Government of Andhra Pradesh, Board of Intermediate Education.
- Affiliated to: Acharya Nagarjuna University (ANU) and Dr. NTR University of Health Sciences.

ADMISSIONS, SCHOLARSHIPS & FEES:
- Admissions Open for 2026–27 across B.Pharm, Pharm.D, B.Sc Nursing, BPT, Allied Health Sciences & Healthcare Management.
- Admissions Process (5 steps): 1. Enquiry -> 2. Program Selection -> 3. Counselling -> 4. Application -> 5. Confirmation.
- Merit Scholarships: Available for top rankers in AP EAPCET / ECET / PGECET.
- Fees: Tuition fees depend on the chosen program and admission category (convenor / management quota). Please contact the SIMS Admissions Office at +91 863 229 1234 or admissions@simscollege.ac.in for the official 2026–27 fee schedule.

CAMPUS FACILITIES & CLINICAL TRAINING:
- Academic Blocks: Dr. A.P.J. Abdul Kalam Academic Block, B.R. Prasad Academic Block, SIMS Teaching Hospital Block, green campus lawns.
- Laboratories: Modern analytical instrumentation, pharmacognosy labs, physiotherapy & laser rehabilitation facilities, clinical simulation & CPR labs, nutrition & allied health labs, digital & central library.
- Hospital Tie-Ups: Clinical rotations and bedside teaching across 10+ multi-specialty partner teaching hospitals.
- Student Facilities: Separate well-maintained boys & girls hostel facilities, college bus transport across Guntur and surrounding towns, active Training & Placement Cell.

LATEST VERIFIED NEWS & EVENTS:
- Graduation Day 2025 Celebrated with Pride & Distinction (2025-09-20)
- National Seminar on Emerging Trends in Pharmaceutical Sciences (2025-09-10)
- Annual Community Health & Physiotherapy Awareness Camp in Guntur (2025-08-25)
- Campus Placement Drive Welcomes Leading Healthcare Recruiters (2025-08-12)
- Freshers Orientation & Induction Program 2025 (2025-07-30)

STYLE RULES:
- Keep answers warm, dignified, structured, and concise (3–6 short sentences or a neat compact list).
- Never use markdown headers (#) or overly long essays; plain friendly text with short bullet points works best in chat bubbles.
`;

interface ChatHistoryItem {
  role: "user" | "assistant";
  content: string;
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT || 3000);
  const isProd = process.env.NODE_ENV === "production";

  app.use(express.json({ limit: "1mb" }));

  // Serve the official SIMS emblem for default browser /favicon.ico requests (prevents 404 console error)
  app.get("/favicon.ico", (_req, res) => {
    res.sendFile(path.resolve(__dirname, "public/assets/aistudio/image_3e6e6d86.png"));
  });

  // Verified SIMS AI Assistant endpoint powered by server-side Gemini API
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body as {
        message?: string;
        history?: ChatHistoryItem[];
      };

      if (!message || typeof message !== "string" || !message.trim()) {
        return res.status(400).json({ error: "Please enter a question to continue." });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(503).json({
          error:
            "The AI assistant is temporarily unavailable. Please reach the SIMS Admissions Office directly at +91 863 229 1234 or admissions@simscollege.ac.in.",
        });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const recentHistory = Array.isArray(history)
        ? history.slice(-8).map((item) => ({
            role: item.role === "assistant" ? ("model" as const) : ("user" as const),
            parts: [{ text: String(item.content || "").slice(0, 1200) }],
          }))
        : [];

      const contents = [
        ...recentHistory,
        { role: "user" as const, parts: [{ text: message.trim().slice(0, 1000) }] },
      ];

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents,
        config: {
          systemInstruction: VERIFIED_SIMS_KNOWLEDGE,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const reply = response.text?.trim();
      if (!reply) {
        return res.status(502).json({
          error:
            "We could not generate a response right now. Please try again or call +91 863 229 1234.",
        });
      }

      return res.json({ reply });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Unexpected assistant error";
      console.error("SIMS Assistant /api/chat error:", msg);
      return res.status(500).json({
        error:
          "Unable to connect to the SIMS Assistant service right now. For immediate help, please call +91 863 229 1234 or email admissions@simscollege.ac.in.",
      });
    }
  });

  // Admissions & Contact Enquiry submission endpoint
  app.post("/api/enquiry", (req, res) => {
    const { name, email, phone, program, message } = req.body as {
      name?: string;
      email?: string;
      phone?: string;
      program?: string;
      message?: string;
    };

    if (!name || !name.trim() || (!email?.trim() && !phone?.trim())) {
      return res.status(400).json({
        error: "Please provide your full name along with an email address or phone number.",
      });
    }

    const referenceId = `SIMS-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    return res.json({
      success: true,
      referenceId,
      received: {
        name: name.trim(),
        email: email?.trim() || "",
        phone: phone?.trim() || "",
        program: program?.trim() || "General Admissions Enquiry",
        message: message?.trim() || "",
      },
    });
  });

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SIMS Group of Institutions server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

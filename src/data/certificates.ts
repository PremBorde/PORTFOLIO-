export interface Certificate {
  slug: string;
  title: string;
  issuer: string;
  recipient: string;
  completedOn: string; // TODO: add the year; it is NOT printed on the certificate
  duration: string;
  certificateId: string; // copy-paste from the PDF; I/l/1 and O/0 are easy to mistype
  verifyUrl: string;
  pdf: string;
  signatory: string;
  collaboration?: string;
  issuerLogo?: string;
  skills?: string[];
  description?: string;
}

export const certificates: Certificate[] = [
  {
    slug: "foundation-of-algorithmic-thinking-python",
    title: "Foundation of Algorithmic Thinking with Python",
    issuer: "LinkedIn Learning",
    recipient: "Prem Borde",
    completedOn: "26 October", // TODO: add the year; it is NOT printed on the certificate
    duration: "1 hour 16 min",
    certificateId: "AU1IZ9a9rPeUmO_IE1R10L1ac9sN", // copy-paste from the PDF; I/l/1 and O/0 are easy to mistype
    verifyUrl: "",
    pdf: "/certificates/linkedin-foundation-of-algorithmic-thinking.pdf",
    signatory: "Tanya Staples, VP, Learning Content at LinkedIn",
    skills: ["Algorithms", "Python", "Computational Thinking", "Problem Solving"],
    description:
      "Comprehensive grounding in algorithmic paradigms, step-by-step problem decomposition, time and space complexity fundamentals, and structured Python implementation.",
  },
  {
    slug: "transformer-models-bert-google-cloud",
    title: "Transformer Models and BERT Model with Google Cloud",
    issuer: "Udacity",
    collaboration: "Google Cloud",
    recipient: "Prem Borde",
    completedOn: "November 4, 2023",
    duration: "4 weeks",
    certificateId: "UD-TRANSFORMERS-BERT-2023",
    verifyUrl: "",
    pdf: "",
    signatory: "Gabe Dalporto, CEO, Udacity",
    skills: ["Transformer Architectures", "BERT", "Google Cloud Vertex AI", "Fine-Tuning", "NLP Pipelines"],
    description:
      "Advanced certification covering self-attention mechanisms, encoder-decoder transformers, BERT tokenization, and production deployment on Google Cloud AI infrastructure.",
  },
  {
    slug: "divide-conquer-sorting-searching-randomized-algorithms",
    title: "Divide and Conquer, Sorting and Searching, and Randomized Algorithms",
    issuer: "Udemy",
    recipient: "Prem Borde",
    completedOn: "26 September", // TODO: add the year; it is NOT printed on the certificate
    duration: "20 total hours",
    certificateId: "UC-3308c41b-93cb-485a-9ee3-462904f8ef53",
    verifyUrl: "https://ude.my/UC-3308c41b-93cb-485a-9ee3-462904f8ef53",
    pdf: "/certificates/udemy-divide-conquer-algorithms.pdf",
    signatory: "Dr. Abdul Bari, Instructor",
    skills: ["Divide & Conquer", "Sorting & Searching", "Randomized Algorithms", "Asymptotic Analysis"],
    description:
      "In-depth analysis of optimal sorting algorithms, randomized quickselect, binary search variations, and recurrence relation solutions.",
  },
];

export function getCertificate(slug: string): Certificate | undefined {
  return certificates.find((c) => c.slug === slug);
}

export function getAllCertificateSlugs(): string[] {
  return certificates.map((c) => c.slug);
}

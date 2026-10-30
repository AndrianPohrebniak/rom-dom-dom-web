export type LegalBlock =
  | {
      type: "clause";
      id: string;
      text: string;
      bullets?: string[];
    }
  | {
      type: "paragraph";
      text: string;
    }
  | {
      type: "bullets";
      items: string[];
    };

export type LegalSection = {
  num: string;
  title: string;
  blocks: LegalBlock[];
};

export type LegalDocument = {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  intro: string[];
  sections: LegalSection[];
  contact: string[];
};

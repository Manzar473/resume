"use client";

import { Document, Page, Text, View, StyleSheet, pdf } from "@react-pdf/renderer";

export type PdfSection = {
  id: string;
  title: string;
  fields: { title?: string; subtitle?: string; description?: string };
};

const styles = StyleSheet.create({
  page: {
    padding: 32,
    fontSize: 11,
  },
  section: {
    marginBottom: 14,
  },
  rule: {
    height: 1,
    backgroundColor: "#e5e7eb",
    marginBottom: 6,
  },
  heading: {
    fontSize: 13,
    fontWeight: 700,
    color: "#111827",
  },
  subtitle: {
    fontSize: 10,
    color: "#374151",
  },
  body: {
    fontSize: 11,
    color: "#4b5563",
    marginTop: 2,
  },
});

function ResumeDoc({ sections }: { sections: PdfSection[] }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {sections.map((s) => (
          <View key={s.id} style={styles.section} wrap>
            <View style={styles.rule} />
            <Text style={styles.heading}>{s.fields.title || s.title}</Text>
            {s.fields.subtitle ? <Text style={styles.subtitle}>{s.fields.subtitle}</Text> : null}
            {s.fields.description ? <Text style={styles.body}>{s.fields.description}</Text> : null}
          </View>
        ))}
      </Page>
    </Document>
  );
}

export async function downloadVectorPdf(sections: PdfSection[]) {
  const blob = await pdf(<ResumeDoc sections={sections} />).toBlob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "resume.pdf";
  a.click();
  URL.revokeObjectURL(url);
}



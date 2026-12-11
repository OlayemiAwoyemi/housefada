import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { BANK_ACCOUNTS, COMPANY, SERVICE_TYPES, formatNaira, toTitleCase, toSentenceCase } from "./services";
import logoUrl from "@/assets/housefada-logo.png";

export interface ReceiptItem {
  item_name: string;
  quantity: number;
  unit_price: number;
  service_type?: string;
}

export interface ReceiptData {
  type: "INVOICE" | "RECEIPT";
  invoice_number: string;
  client_name: string;
  client_email: string;
  client_whatsapp: string;
  service_type: string;
  status: string;
  notes?: string | null;
  created_at: string;
  paid_at?: string | null;
  items: ReceiptItem[];
  total_amount: number;
}

// Brand tokens
const BRAND = {
  ink: [17, 17, 17] as [number, number, number],
  sub: [110, 116, 130] as [number, number, number],
  line: [225, 228, 234] as [number, number, number],
  panel: [248, 250, 252] as [number, number, number],
  red: [255, 26, 71] as [number, number, number], // hsl(350 100% 55%)
  black: [15, 15, 15] as [number, number, number],
};

const loadImage = (src: string): Promise<{ dataUrl: string; w: number; h: number }> =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) return reject(new Error("no ctx"));
      ctx.drawImage(img, 0, 0);
      resolve({ dataUrl: canvas.toDataURL("image/png"), w: img.naturalWidth, h: img.naturalHeight });
    };
    img.onerror = reject;
    img.src = src;
  });

export const generateReceiptPdf = async (data: ReceiptData): Promise<Blob> => {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 15;
  const contentW = pageW - margin * 2;

  const setFill = (rgb: [number, number, number]) => doc.setFillColor(rgb[0], rgb[1], rgb[2]);
  const setDraw = (rgb: [number, number, number]) => doc.setDrawColor(rgb[0], rgb[1], rgb[2]);
  const setText = (rgb: [number, number, number]) => doc.setTextColor(rgb[0], rgb[1], rgb[2]);

  // ============ HEADER BAND ============
  const headerH = 42;
  setFill(BRAND.black);
  doc.rect(0, 0, pageW, headerH, "F");
  // Red accent stripe
  setFill(BRAND.red);
  doc.rect(0, headerH, pageW, 1.4, "F");

  // Logo (left)
  try {
    const logo = await loadImage(logoUrl);
    const logoH = 20;
    const logoW = (logo.w / logo.h) * logoH;
    doc.addImage(logo.dataUrl, "PNG", margin, (headerH - logoH) / 2, logoW, logoH);
  } catch {
    setText([255, 255, 255]);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.text("HouseFada", margin, 22);
  }

  // Title + invoice # (right)
  setText(BRAND.red);
  doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
  doc.text(data.type, pageW - margin, 19, { align: "right" });
  setText([230, 230, 230]);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text(`# ${data.invoice_number}`, pageW - margin, 27, { align: "right" });

  // ============ META BLOCK ============
  let y = headerH + 12;
  const colLW = contentW * 0.55;
  const colRX = margin + colLW + 6;

  const label = (t: string, x: number, yy: number) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    setText(BRAND.sub);
    doc.text(t.toUpperCase(), x, yy);
  };
  const value = (t: string, x: number, yy: number, opts?: { bold?: boolean; size?: number }) => {
    doc.setFont("helvetica", opts?.bold ? "bold" : "normal");
    doc.setFontSize(opts?.size ?? 10);
    setText(BRAND.ink);
    doc.text(t, x, yy);
  };

  // Left column – Billed To
  label("Billed To", margin, y);
  value(toTitleCase(data.client_name), margin, y + 5, { bold: true, size: 11 });
  value(data.client_email.toLowerCase(), margin, y + 10);
  value(`WhatsApp: ${data.client_whatsapp}`, margin, y + 15);

  // Right column – Details
  label(data.type === "RECEIPT" ? "Payment Details" : "Invoice Details", colRX, y);
  const issued = new Date(data.created_at).toLocaleDateString("en-NG", {
    day: "2-digit", month: "short", year: "numeric",
  });
  value(`Issued: ${issued}`, colRX, y + 5);
  value(`Status: ${data.status.replace("_", " ").toUpperCase()}`, colRX, y + 10);
  if (data.type === "RECEIPT" && data.paid_at) {
    const paid = new Date(data.paid_at).toLocaleString("en-NG", {
      day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
    });
    value(`Paid: ${paid}`, colRX, y + 15);
  }

  y += 22;
  // Divider
  setDraw(BRAND.line);
  doc.setLineWidth(0.2);
  doc.line(margin, y, pageW - margin, y);
  y += 6;

  // ============ ITEMS TABLE ============
  const groups = new Map<string, ReceiptItem[]>();
  for (const it of data.items) {
    const key = it.service_type || data.service_type || "Other";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(it);
  }

  type Cell = { content: string; colSpan?: number; styles?: Record<string, unknown> };
  const body: Cell[][] = [];
  let counter = 1;
  for (const [svc, list] of groups) {
    body.push([
      {
        content: svc.toUpperCase(),
        colSpan: 5,
        styles: {
          fillColor: [243, 244, 246],
          textColor: [55, 65, 81],
          fontStyle: "bold",
          fontSize: 8.5,
          halign: "left",
          cellPadding: { top: 2.5, right: 3, bottom: 2.5, left: 3 },
        },
      },
    ]);
    for (const it of list) {
      body.push([
        { content: String(counter++) },
        { content: toTitleCase(it.item_name) },
        { content: String(it.quantity) },
        { content: formatNaira(it.unit_price) },
        { content: formatNaira((it.quantity || 0) * (it.unit_price || 0)) },
      ]);
    }
  }

  autoTable(doc, {
    startY: y,
    margin: { left: margin, right: margin },
    head: [["#", "Item / Service", "Qty", "Unit Price", "Amount"]],
    body: body as unknown as (string | number)[][],
    theme: "grid",
    headStyles: {
      fillColor: BRAND.black,
      textColor: 255,
      fontStyle: "bold",
      fontSize: 9.5,
      halign: "left",
      cellPadding: 3,
    },
    styles: {
      fontSize: 9.5,
      cellPadding: 3,
      font: "helvetica",
      overflow: "linebreak",
      lineColor: BRAND.line,
      lineWidth: 0.15,
      textColor: BRAND.ink,
    },
    alternateRowStyles: { fillColor: [252, 252, 253] },
    columnStyles: {
      0: { cellWidth: 10, halign: "center" },
      1: { cellWidth: "auto", halign: "left" },
      2: { cellWidth: 14, halign: "center" },
      3: { cellWidth: 32, halign: "right" },
      4: { cellWidth: 34, halign: "right" },
    },
    tableWidth: contentW,
  });

  // ============ TOTAL ============
  // @ts-expect-error lastAutoTable added by autotable
  let finalY: number = doc.lastAutoTable.finalY;

  // Total panel (aligned to table right edge)
  const totalBoxW = 66;
  const totalBoxX = pageW - margin - totalBoxW;
  const totalBoxH = 14;
  finalY += 4;
  setFill(BRAND.black);
  doc.roundedRect(totalBoxX, finalY, totalBoxW, totalBoxH, 1.5, 1.5, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  setText([220, 220, 220]);
  doc.text("TOTAL", totalBoxX + 4, finalY + 8.5);
  setText([255, 255, 255]);
  doc.setFontSize(12);
  doc.text(formatNaira(data.total_amount), totalBoxX + totalBoxW - 4, finalY + 8.8, { align: "right" });
  finalY += totalBoxH + 8;

  // ============ NOTES ============
  const ensureSpace = (needed: number) => {
    if (finalY + needed > pageH - 28) {
      doc.addPage();
      finalY = 20;
    }
  };

  if (data.notes) {
    const wrapped = doc.splitTextToSize(toSentenceCase(data.notes), contentW - 8);
    const notesH = 8 + wrapped.length * 4.5;
    ensureSpace(notesH + 4);
    setFill(BRAND.panel);
    setDraw(BRAND.line);
    doc.roundedRect(margin, finalY, contentW, notesH, 2, 2, "FD");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    setText(BRAND.sub);
    doc.text("NOTES", margin + 4, finalY + 5.5);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    setText(BRAND.ink);
    doc.text(wrapped, margin + 4, finalY + 10.5);
    finalY += notesH + 6;
  }

  // ============ PAYMENT INSTRUCTIONS (invoice only) ============
  if (data.type === "INVOICE") {
    const lineCount = BANK_ACCOUNTS.length;
    const boxH = 17 + lineCount * 8;
    ensureSpace(boxH + 4);
    setFill(BRAND.panel);
    setDraw(BRAND.line);
    doc.roundedRect(margin, finalY, contentW, boxH, 2, 2, "FD");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    setText(BRAND.sub);
    doc.text("PAYMENT INSTRUCTIONS", margin + 4, finalY + 5.5);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    setText(BRAND.ink);
    doc.text(
      `Transfer to any account below and quote invoice ${data.invoice_number}.`,
      margin + 4,
      finalY + 10.5
    );
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    BANK_ACCOUNTS.forEach((acc, i) => {
      const rowY = finalY + 16 + i * 8;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      setText(BRAND.ink);
      doc.text(acc.bank, margin + 4, rowY);
      doc.setFont("helvetica", "normal");
      doc.text(acc.name, margin + 48, rowY);
      doc.setFont("helvetica", "bold");
      doc.text(acc.number, pageW - margin - 4, rowY, { align: "right" });
    });
    finalY += boxH + 8;
  }

  // ============ SERVICE CATALOGUE ============
  const allServices = SERVICE_TYPES.filter((s) => s !== "Other");
  const rowH = 6.5;
  const half = Math.ceil(allServices.length / 2);
  const catH = 10 + half * rowH;
  ensureSpace(catH + 4);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  setText(BRAND.sub);
  doc.text("HOUSEFADA SERVICE CATALOGUE", margin, finalY);
  finalY += 6;

  const activeServices = new Set<string>();
  data.items.forEach((it) => it.service_type && activeServices.add(it.service_type));
  if (activeServices.size === 0 && data.service_type) {
    data.service_type.split(",").forEach((s) => activeServices.add(s.trim()));
  }

  const colWidth = contentW / 2;
  const boxSize = 3.4;

  allServices.forEach((s, i) => {
    const col = i < half ? 0 : 1;
    const row = i < half ? i : i - half;
    const x = margin + col * colWidth;
    const yy = finalY + row * rowH;
    const isCurrent = activeServices.has(s);

    if (isCurrent) {
      setFill(BRAND.red);
      setDraw(BRAND.red);
      doc.rect(x, yy - boxSize + 0.4, boxSize, boxSize, "FD");
      doc.setDrawColor(255, 255, 255);
      doc.setLineWidth(0.5);
      doc.line(x + 0.7, yy - 1.2, x + 1.5, yy - 0.4);
      doc.line(x + 1.5, yy - 0.4, x + 3.0, yy - 2.6);
      doc.setLineWidth(0.2);
      doc.setFont("helvetica", "bold");
      setText(BRAND.red);
    } else {
      setDraw([180, 188, 200]);
      doc.setFillColor(255, 255, 255);
      doc.rect(x, yy - boxSize + 0.4, boxSize, boxSize, "FD");
      doc.setFont("helvetica", "normal");
      setText(BRAND.sub);
    }
    doc.setFontSize(9);
    doc.text(s, x + boxSize + 2.2, yy);
  });

  // ============ FOOTER ============
  const footerY = pageH - 20;
  setDraw(BRAND.line);
  doc.setLineWidth(0.2);
  doc.line(margin, footerY, pageW - margin, footerY);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  setText(BRAND.sub);
  doc.text(
    data.type === "RECEIPT"
      ? "Thank you for your payment. We appreciate your business."
      : "Please make payment by the agreed date and quote the invoice number on transfer.",
    pageW / 2,
    footerY + 5,
    { align: "center" }
  );
  doc.text(
    `${COMPANY.name}  •  ${COMPANY.email}  •  ${COMPANY.phone}`,
    pageW / 2,
    footerY + 10,
    { align: "center" }
  );
  setText(BRAND.red);
  doc.setFont("helvetica", "bold");
  doc.textWithLink("www.housefada.com", pageW / 2, footerY + 15, {
    align: "center",
    url: "https://www.housefada.com",
  });

  return doc.output("blob");
};

export const downloadReceiptPdf = async (data: ReceiptData) => {
  const blob = await generateReceiptPdf(data);
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${data.type.toLowerCase()}-${data.invoice_number}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

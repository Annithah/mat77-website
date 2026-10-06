import fs from "fs";
import path from "path";
import zlib from "zlib";
import { fileURLToPath } from "url";
import { readPngRgb } from "./pngRgb.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const logoPath = path.resolve(here, "../../assets/logo.png");

const GREEN = "#1a5c2a";
const INK = "#14241a";
const MUTED = "#6b7c72";
const LINE = "#dce6df";
const ALT = "#f3f6f4";
const WHITE = "#ffffff";
const SAGE = "#a8d5a2";

export type ReportTable = {
  title: string;
  headers: string[];
  rows: unknown[][];
};

export type ReportDocument = {
  title: string;
  period: string;
  generatedAt: string;
  company?: string;
  motto?: string;
  tables: ReportTable[];
};

function csvCell(value: unknown) {
  const text = value == null ? "" : String(value);
  if (/[",\n]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
}

export function toCsv(doc: ReportDocument) {
  const lines = [
    csvCell(doc.company || "MAT77 Corporate Group"),
    csvCell(doc.title),
    `Period,${csvCell(doc.period)}`,
    `Generated,${csvCell(doc.generatedAt)}`,
    "",
  ];
  for (const table of doc.tables) {
    lines.push(csvCell(table.title));
    lines.push(table.headers.map(csvCell).join(","));
    if (!table.rows.length) lines.push("No records for this period");
    for (const row of table.rows) lines.push(row.map(csvCell).join(","));
    lines.push("");
  }
  return lines.join("\n");
}

export function toExcelXml(doc: ReportDocument) {
  const company = escapeXml(doc.company || "MAT77 Corporate Group");
  const sheets = doc.tables
    .map((table, index) => {
      const body = [
        xmlRow([company], "Title"),
        xmlRow([table.title], "Subtitle"),
        xmlRow([`Period: ${doc.period}`], "Meta"),
        xmlRow([`Generated: ${doc.generatedAt}`], "Meta"),
        xmlRow([""]),
        xmlRow(table.headers, "Header"),
        ...(table.rows.length
          ? table.rows.map((row, rowIndex) => xmlRow(row.map((cell) => String(cell ?? "")), rowIndex % 2 ? "Alt" : "Cell"))
          : [xmlRow(["No records for this period"], "Meta")]),
      ].join("");
      return `<Worksheet ss:Name="${escapeXml((table.title || `Sheet ${index + 1}`).slice(0, 31))}"><Table>${body}</Table></Worksheet>`;
    })
    .join("");

  return `<?xml version="1.0"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
<Styles>
  <Style ss:ID="Default"><Font ss:FontName="Calibri" ss:Size="11" ss:Color="${INK}"/></Style>
  <Style ss:ID="Title"><Font ss:FontName="Calibri" ss:Size="16" ss:Bold="1" ss:Color="${GREEN}"/></Style>
  <Style ss:ID="Subtitle"><Font ss:FontName="Calibri" ss:Size="13" ss:Bold="1" ss:Color="${INK}"/></Style>
  <Style ss:ID="Meta"><Font ss:FontName="Calibri" ss:Size="10" ss:Color="${MUTED}"/></Style>
  <Style ss:ID="Header"><Font ss:FontName="Calibri" ss:Size="10" ss:Bold="1" ss:Color="${WHITE}"/><Interior ss:Color="${GREEN}" ss:Pattern="Solid"/></Style>
  <Style ss:ID="Cell"><Font ss:FontName="Calibri" ss:Size="10" ss:Color="${INK}"/><Interior ss:Color="${WHITE}" ss:Pattern="Solid"/></Style>
  <Style ss:ID="Alt"><Font ss:FontName="Calibri" ss:Size="10" ss:Color="${INK}"/><Interior ss:Color="${ALT}" ss:Pattern="Solid"/></Style>
</Styles>
${sheets}
</Workbook>`;
}

export function toWordHtml(doc: ReportDocument) {
  const company = escapeHtml(doc.company || "MAT77 Corporate Group");
  const motto = escapeHtml(doc.motto || "Local offices. International reach.");
  const logo = logoDataUri();
  const body = doc.tables
    .map((table) => {
      const head = table.headers.map((cell) => `<th>${escapeHtml(cell)}</th>`).join("");
      const rows = table.rows.length
        ? table.rows
            .map((row, index) => `<tr class="${index % 2 ? "alt" : ""}">${row.map((cell) => `<td>${escapeHtml(String(cell ?? "—"))}</td>`).join("")}</tr>`)
            .join("")
        : `<tr><td colspan="${Math.max(table.headers.length, 1)}">No records for this period.</td></tr>`;
      return `<h2>${escapeHtml(table.title)}</h2><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table>`;
    })
    .join("");

  return `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word">
<head><meta charset="utf-8"><title>${escapeHtml(doc.title)}</title>
<style>
  body{font-family:Calibri,Arial,sans-serif;color:${INK};margin:28px}
  .letterhead{border-bottom:4px solid ${GREEN};padding:0 0 16px;margin-bottom:18px}
  .brand{display:flex;align-items:center;gap:14px}
  .brand img{height:48px}
  .eyebrow{letter-spacing:3px;font-size:11px;color:${GREEN};text-transform:uppercase;margin:0 0 4px}
  .motto{color:${MUTED};font-size:12px;margin:0}
  h1{color:${GREEN};font-size:26px;margin:8px 0 6px}
  .meta{color:${MUTED};font-size:12px;margin:2px 0}
  h2{color:${INK};font-size:16px;margin:22px 0 8px}
  table{border-collapse:collapse;width:100%;margin:0 0 18px;font-size:12px}
  th{background:${GREEN};color:${WHITE};text-align:left;padding:8px 7px;border:1px solid ${GREEN}}
  td{border:1px solid ${LINE};padding:7px;vertical-align:top}
  tr.alt td{background:${ALT}}
  .foot{border-top:2px solid ${SAGE};margin-top:28px;padding-top:10px;color:${MUTED};font-size:11px}
</style>
</head>
<body>
<div class="letterhead">
  <div class="brand">
    ${logo ? `<img src="${logo}" alt="MAT77" />` : ""}
    <div>
      <p class="eyebrow">${company}</p>
      <p class="motto">${motto}</p>
    </div>
  </div>
</div>
<h1>${escapeHtml(doc.title)}</h1>
<p class="meta">Period: ${escapeHtml(doc.period)}</p>
<p class="meta">Generated: ${escapeHtml(doc.generatedAt)}</p>
${body}
<div class="foot">${company} · Staff report · ${escapeHtml(doc.generatedAt)}</div>
</body></html>`;
}

export function toPdf(doc: ReportDocument) {
  const maxCols = Math.max(3, ...doc.tables.map((table) => table.headers.length));
  const landscape = maxCols >= 6;
  const pageWidth = landscape ? 841.89 : 595.28;
  const pageHeight = landscape ? 595.28 : 841.89;
  const margin = 36;
  const contentWidth = pageWidth - margin * 2;
  const logo = loadLogo();
  const logoHeight = 36;
  const logoWidth = logo ? Math.min(86, (logo.width / logo.height) * logoHeight) : 0;
  const pages: string[] = [];

  let stream = "";
  let cursor = pageHeight - margin;

  const flush = () => {
    pages.push(stream);
    stream = "";
    cursor = pageHeight - margin;
  };

  const ensure = (need: number) => {
    if (cursor - need < margin + 28) {
      flush();
      drawHeader();
    }
  };

  const drawHeader = () => {
    stream += rect(0, pageHeight - 78, pageWidth, 78, GREEN);
    stream += rect(0, pageHeight - 80, pageWidth, 2, SAGE);
    if (logo) {
      stream += rect(margin - 3, pageHeight - 66, logoWidth + 6, logoHeight + 8, WHITE);
      stream += `q ${n(logoWidth)} 0 0 ${n(logoHeight)} ${n(margin)} ${n(pageHeight - 62)} cm /Im1 Do Q\n`;
    }
    const textLeft = margin + (logo ? logoWidth + 12 : 0);
    stream += text(doc.company || "MAT77 Corporate Group", textLeft, pageHeight - 38, 13, WHITE, true);
    stream += text(doc.motto || "Local offices. International reach.", textLeft, pageHeight - 54, 8, SAGE);
    cursor = pageHeight - 98;
    stream += text(doc.title, margin, cursor, 18, GREEN, true);
    cursor -= 16;
    stream += text(`Period  ${doc.period}`, margin, cursor, 9, MUTED);
    stream += text(`Generated  ${doc.generatedAt}`, margin + contentWidth * 0.52, cursor, 9, MUTED);
    cursor -= 14;
    stream += rect(margin, cursor, contentWidth, 1.5, GREEN);
    cursor -= 18;
  };

  drawHeader();

  for (const table of doc.tables) {
    const widths = columnWidths(table.headers, table.rows, contentWidth);
    const headerLines = table.headers.map((header, index) => wrapText(header, widths[index] - 8, 8));
    const headerHeight = Math.max(20, Math.max(...headerLines.map((lines) => lines.length)) * 10 + 10);

    ensure(headerHeight + 28);
    stream += text(table.title, margin, cursor, 11, INK, true);
    cursor -= 16;

    const drawTableHeader = () => {
      stream += rect(margin, cursor - headerHeight + 6, contentWidth, headerHeight, GREEN);
      let x = margin;
      table.headers.forEach((header, index) => {
        const lines = wrapText(header, widths[index] - 8, 8);
        lines.forEach((line, lineIndex) => {
          stream += text(line, x + 4, cursor - 6 - lineIndex * 10, 8, WHITE, true);
        });
        x += widths[index];
      });
      cursor -= headerHeight + 2;
    };

    drawTableHeader();

    const sourceRows = table.rows.length ? table.rows : [table.headers.map((_, index) => (index === 0 ? "No records for this period." : ""))];
    for (let rowIndex = 0; rowIndex < sourceRows.length; rowIndex += 1) {
      const row = sourceRows[rowIndex];
      const cellLines = table.headers.map((_, index) => wrapText(String(row[index] ?? "—"), widths[index] - 8, 8));
      const rowHeight = Math.max(16, Math.max(...cellLines.map((lines) => lines.length)) * 10 + 8);
      if (cursor - rowHeight < margin + 28) {
        flush();
        drawHeader();
        stream += text(`${table.title}  (continued)`, margin, cursor, 11, INK, true);
        cursor -= 16;
        drawTableHeader();
      }
      const fill = rowIndex % 2 ? ALT : WHITE;
      stream += rect(margin, cursor - rowHeight + 6, contentWidth, rowHeight, fill);
      stream += `0.75 w ${pdfColor(LINE)} RG ${n(margin)} ${n(cursor - rowHeight + 6)} ${n(contentWidth)} ${n(rowHeight)} re S\n`;
      let x = margin;
      cellLines.forEach((lines, index) => {
        lines.forEach((line, lineIndex) => {
          stream += text(line, x + 4, cursor - 4 - lineIndex * 10, 8, INK);
        });
        stream += `${n(x)} ${n(cursor - rowHeight + 6)} m ${n(x)} ${n(cursor + 6)} l S\n`;
        x += widths[index];
      });
      cursor -= rowHeight;
    }
    cursor -= 16;
  }

  flush();

  return buildPdf(pages, pageWidth, pageHeight, logo);
}

function buildPdf(pageStreams: string[], pageWidth: number, pageHeight: number, logo: ReturnType<typeof loadLogo>) {
  const objects: Buffer[] = [];
  const add = (...parts: Array<string | Uint8Array>) => {
    const id = objects.length + 1;
    const chunks: Uint8Array[] = [Buffer.from(`${id} 0 obj\n`, "ascii")];
    for (const part of parts) chunks.push(typeof part === "string" ? Buffer.from(part, "utf8") : part);
    chunks.push(Buffer.from("\nendobj\n", "ascii"));
    objects.push(Buffer.concat(chunks));
    return id;
  };

  add("<< /Type /Catalog /Pages 2 0 R >>");
  add("<< /Type /Pages /Kids [] /Count 0 >>");
  const fontId = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
  const fontBoldId = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>");
  let imageId = 0;
  if (logo) {
    const packed = zlib.deflateSync(logo.rgb);
    imageId = add(
      `<< /Type /XObject /Subtype /Image /Width ${logo.width} /Height ${logo.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /FlateDecode /Length ${packed.length} >>\nstream\n`,
      packed,
      Buffer.from("\nendstream", "ascii"),
    );
  }

  const pageIds: number[] = [];
  pageStreams.forEach((content, index) => {
    const footer =
      text("MAT77 Corporate Group  ·  Staff report", 36, 22, 8, MUTED) +
      text(`Page ${index + 1} of ${pageStreams.length}`, pageWidth - 110, 22, 8, MUTED);
    const full = Buffer.from(content + footer, "utf8");
    const contentId = add(`<< /Length ${full.length} >>\nstream\n`, full, Buffer.from("\nendstream", "ascii"));
    const imageRes = imageId ? ` /XObject << /Im1 ${imageId} 0 R >>` : "";
    pageIds.push(
      add(
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${n(pageWidth)} ${n(pageHeight)}] /Contents ${contentId} 0 R /Resources << /Font << /F1 ${fontId} 0 R /F2 ${fontBoldId} 0 R >>${imageRes} >> >>`,
      ),
    );
  });

  objects[1] = Buffer.from(
    `2 0 obj\n<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>\nendobj\n`,
    "ascii",
  );

  const header = Buffer.from("%PDF-1.4\n", "ascii");
  const xref: number[] = [0];
  const parts: Uint8Array[] = [header];
  let offset = header.length;
  for (const object of objects) {
    xref.push(offset);
    parts.push(object);
    offset += object.length;
  }
  const xrefTable = Buffer.from(
    `xref\n0 ${xref.length}\n${xref
      .map((value, index) => (index === 0 ? "0000000000 65535 f \n" : `${String(value).padStart(10, "0")} 00000 n \n`))
      .join("")}trailer << /Size ${xref.length} /Root 1 0 R >>\nstartxref\n${offset}\n%%EOF`,
    "ascii",
  );
  parts.push(xrefTable);
  return Buffer.concat(parts);
}

function loadLogo() {
  return readPngRgb(logoPath);
}

function logoDataUri() {
  if (!fs.existsSync(logoPath)) return "";
  return `data:image/png;base64,${fs.readFileSync(logoPath).toString("base64")}`;
}

function columnWidths(headers: string[], rows: unknown[][], total: number) {
  const weights = headers.map((header, index) => {
    const sample = [header, ...rows.slice(0, 12).map((row) => String(row[index] ?? ""))];
    const longest = Math.max(...sample.map((text) => text.length));
    return Math.min(28, Math.max(8, longest));
  });
  const sum = weights.reduce((totalWeight, weight) => totalWeight + weight, 0) || headers.length;
  return weights.map((weight) => (weight / sum) * total);
}

function wrapText(value: string, width: number, fontSize: number) {
  const text = ascii(value || "—");
  const max = Math.max(4, Math.floor(width / (fontSize * 0.5)));
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length <= max) {
      current = next;
      continue;
    }
    if (current) lines.push(current);
    if (word.length > max) {
      for (let i = 0; i < word.length; i += max) lines.push(word.slice(i, i + max));
      current = "";
    } else {
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 4);
}

function text(value: string, x: number, y: number, size: number, color: string, bold = false) {
  return `BT /${bold ? "F2" : "F1"} ${n(size)} Tf ${pdfColor(color)} rg ${n(x)} ${n(y)} Td (${escapePdf(ascii(value))}) Tj ET\n`;
}

function rect(x: number, y: number, w: number, h: number, color: string) {
  return `${pdfColor(color)} rg ${n(x)} ${n(y)} ${n(w)} ${n(h)} re f\n`;
}

function pdfColor(hex: string) {
  const value = parseInt(hex.slice(1), 16);
  return `${n(((value >> 16) & 255) / 255)} ${n(((value >> 8) & 255) / 255)} ${n((value & 255) / 255)}`;
}

function n(value: number) {
  return String(Math.round(value * 100) / 100);
}

function ascii(value: string) {
  return value.replace(/[^\x20-\x7E]/g, (char) => {
    const map: Record<string, string> = { "—": "-", "–": "-", "’": "'", "“": '"', "”": '"' };
    return map[char] || "?";
  });
}

function xmlRow(cells: string[], style?: string) {
  const styleAttr = style ? ` ss:StyleID="${style}"` : "";
  return `<Row>${cells
    .map((cell) => `<Cell${styleAttr}><Data ss:Type="String">${escapeXml(cell)}</Data></Cell>`)
    .join("")}</Row>`;
}

function escapeXml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function escapeHtml(value: string) {
  return escapeXml(value).replace(/"/g, "&quot;");
}

function escapePdf(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

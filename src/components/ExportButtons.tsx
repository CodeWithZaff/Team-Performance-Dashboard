import { saveAs } from "file-saver";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";

export default function ExportButtons({ team }: { team: any[] }) {
  function exportExcel() {
    const ws = XLSX.utils.json_to_sheet(team);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Team");
    XLSX.writeFile(wb, "team_report.xlsx");
  }

  function exportPDF() {
    const pdf = new jsPDF();
    pdf.setFontSize(12);
    pdf.text("Team Performance Report", 14, 16);

    team.forEach((t, i) => {
      pdf.text(`${i + 1}. ${t.name} — ₹${t.revenue.toLocaleString("en-IN")}`, 14, 28 + i * 8);
    });

    pdf.save("team_report.pdf");
  }

  return (
    <div className="flex gap-3">
      <button onClick={exportExcel} className="bg-blue-600 px-3 py-2 rounded">Export Excel</button>
      <button onClick={exportPDF} className="bg-green-600 px-3 py-2 rounded">Export PDF</button>
    </div>
  );
}

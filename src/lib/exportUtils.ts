import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

/**
 * Export data to CSV format
 */
export const exportToCSV = (data: any[], filename: string) => {
    if (!data || data.length === 0) {
        alert('No data available to export');
        return;
    }

    try {
        // Collect all unique keys from all objects to handle heterogeneous data
        const allKeys = new Set<string>();
        data.forEach(item => Object.keys(item).forEach(key => allKeys.add(key)));
        const headers = Array.from(allKeys);

        const csvRows = [
            headers.join(','),
            ...data.map(row =>
                headers.map(header => {
                    const value = row[header] ?? '';
                    const stringValue = typeof value === 'object' ? JSON.stringify(value).replace(/"/g, '""') : String(value).replace(/"/g, '""');
                    return `"${stringValue}"`;
                }).join(',')
            )
        ];

        const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        if (link.download !== undefined) {
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', `${filename}.csv`);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    } catch (error) {
        console.error('CSV Export Error:', error);
        alert('Failed to generate CSV');
    }
};

/**
 * Export data to JSON format
 */
export const exportToJSON = (data: any[], filename: string) => {
    if (!data || data.length === 0) {
        alert('No data available to export');
        return;
    }

    try {
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const link = document.createElement('a');
        if (link.download !== undefined) {
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', `${filename}.json`);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    } catch (error) {
        console.error('JSON Export Error:', error);
        alert('Failed to generate JSON');
    }
};

/**
 * Export data to PDF format with professional branding and styling
 */
export const exportToPDF = (data: any[], filename: string, title: string) => {
    if (!data || data.length === 0) {
        alert('No data available to export');
        return;
    }

    try {
        const doc = new jsPDF('landscape', 'mm', 'a4');
        const pageWidth = doc.internal.pageSize.width;
        const pageHeight = doc.internal.pageSize.height;

        // --- Branded Header ---
        // Top Border / Bar
        doc.setFillColor(255, 107, 107); // Neo-red
        doc.rect(0, 0, pageWidth, 15, 'F');
        doc.setDrawColor(0, 0, 0);
        doc.setLineWidth(1);
        doc.line(0, 15, pageWidth, 15);

        // Logo / Title
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(28);
        doc.setTextColor(0, 0, 0);
        doc.text('EVENTIFY', 14, 11);

        doc.setFontSize(10);
        doc.text('PREMIUM EVENT MANAGEMENT PLATFORM', 70, 10);

        // Report Info Section
        doc.setFontSize(22);
        doc.text(title.toUpperCase(), 14, 30);

        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(100, 100, 100);
        doc.text(`Report ID: #EVT-${Math.floor(Math.random() * 100000)}`, 14, 36);
        doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 41);

        // --- Data Processing ---
        const allKeys = new Set<string>();
        // Filter out internal fields and ensure important ones come first
        data.forEach(item => Object.keys(item).forEach(key => {
            if (!key.startsWith('_') && key !== 'id') allKeys.add(key);
        }));
        const headers = Array.from(allKeys);

        const body = data.map(item =>
            headers.map(h => {
                const val = item[h];
                if (val === null || val === undefined) return '-';
                if (typeof val === 'boolean') return val ? 'YES' : 'NO';
                if (typeof val === 'object') return 'VIEW DETAILS';
                return String(val);
            })
        );

        const prettyHeaders = headers.map(h =>
            h.replace(/([A-Z])/g, ' $1')
                .replace(/^./, str => str.toUpperCase())
                .replace(/_/g, ' ')
                .trim()
        );

        // --- Table Generation ---
        autoTable(doc, {
            head: [prettyHeaders],
            body: body,
            startY: 50,
            theme: 'grid',
            headStyles: {
                fillColor: [255, 217, 61], // Neo-yellow
                textColor: [0, 0, 0],
                lineWidth: 0.5,
                lineColor: [0, 0, 0],
                fontStyle: 'bold',
                halign: 'center',
                fontSize: 9
            },
            styles: {
                lineColor: [0, 0, 0],
                lineWidth: 0.2,
                fontSize: 8,
                cellPadding: 3,
                font: 'helvetica',
                textColor: [0, 0, 0]
            },
            alternateRowStyles: {
                fillColor: [255, 253, 245] // Off-white
            },
            margin: { top: 50, left: 14, right: 14, bottom: 20 },
            didDrawPage: () => {
                // --- Footer on every page ---
                doc.setDrawColor(0, 0, 0);
                doc.setLineWidth(0.5);
                doc.line(14, pageHeight - 15, pageWidth - 14, pageHeight - 15);

                doc.setFontSize(8);
                doc.setTextColor(120, 120, 120);
                doc.text('POWERED BY EVENTIFY / SHIVAMWEB.IN', 14, pageHeight - 10);

                const str = `Page ${doc.getNumberOfPages()}`;
                doc.text(str, pageWidth - 25, pageHeight - 10);
            }
        });

        doc.save(`${filename}.pdf`);
    } catch (error) {
        console.error('PDF Export Error:', error);
        alert('Could not generate the premium PDF. Please check data format.');
    }
};

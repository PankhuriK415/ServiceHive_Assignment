"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.convertToCSV = void 0;
const convertToCSV = (data, fields, headers) => {
    const headerRow = headers.join(',') + '\r\n';
    const rows = data.map((item) => {
        return fields
            .map((field) => {
            let value = '';
            // Handle nested paths (e.g. 'createdBy.name')
            if (field.includes('.')) {
                const parts = field.split('.');
                let current = item;
                for (const part of parts) {
                    current = current ? current[part] : undefined;
                }
                value = current !== undefined && current !== null ? current : '';
            }
            else {
                value = item[field] !== undefined && item[field] !== null ? item[field] : '';
            }
            // Format dates nicely
            if (value instanceof Date) {
                value = value.toISOString();
            }
            else if (typeof value === 'object' && value !== null) {
                value = JSON.stringify(value);
            }
            // Standard CSV cell formatting
            const cellString = String(value);
            const escaped = cellString.replace(/"/g, '""');
            if (escaped.includes(',') || escaped.includes('\n') || escaped.includes('\r') || escaped.includes('"')) {
                return `"${escaped}"`;
            }
            return escaped;
        })
            .join(',');
    });
    return headerRow + rows.join('\r\n');
};
exports.convertToCSV = convertToCSV;
exports.default = exports.convertToCSV;

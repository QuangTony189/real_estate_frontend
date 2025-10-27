/**
 * Format price in VND to readable format
 * Examples:
 * - 500000000 -> "500 triệu"
 * - 1500000000 -> "1.5 tỷ"
 * - 15000000000 -> "15 tỷ"
 */
export const formatPrice = (price: number | null): string => {
    if (price === null || price === 0) {
        return "Thỏa thuận";
    }

    const billion = 1000000000; // 1 tỷ
    const million = 1000000; // 1 triệu

    if (price >= billion) {
        const value = price / billion;
        return value % 1 === 0 ? `${value} tỷ` : `${value.toFixed(1)} tỷ`;
    }

    if (price >= million) {
        const value = price / million;
        return value % 1 === 0 ? `${value} triệu` : `${value.toFixed(0)} triệu`;
    }

    return `${price.toLocaleString("vi-VN")} đ`;
};

/**
 * Format area in square meters
 */
export const formatArea = (area: string | number): string => {
    const areaNum = typeof area === "string" ? parseFloat(area) : area;
    return `${areaNum.toFixed(0)} m²`;
};

/**
 * Format date to Vietnamese format
 */
export const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString("vi-VN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    });
};

/**
 * Parse price string to number (reverse of formatPrice)
 */
export const parsePrice = (priceStr: string): number => {
    const billion = 1000000000;
    const million = 1000000;

    if (priceStr.includes("tỷ")) {
        const value = parseFloat(priceStr.replace("tỷ", "").trim());
        return value * billion;
    }

    if (priceStr.includes("triệu")) {
        const value = parseFloat(priceStr.replace("triệu", "").trim());
        return value * million;
    }

    return 0;
};

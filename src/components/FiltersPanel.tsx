import React, { useState } from "react";
import { Filters } from "../types";
import { mockLandTypes } from "../mocks/data";

interface FiltersPanelProps {
    filters: Filters;
    onFiltersChange: (filters: Filters) => void;
}

const pricePresets = [
    { label: "Tất cả khoảng giá", min: null, max: null },
    { label: "Dưới 500 triệu", min: 0, max: 500000000 },
    { label: "500 - 800 triệu", min: 500000000, max: 800000000 },
    { label: "800 triệu - 1 tỷ", min: 800000000, max: 1000000000 },
    { label: "1 - 3 tỷ", min: 1000000000, max: 3000000000 },
    { label: "3 - 5 tỷ", min: 3000000000, max: 5000000000 },
    { label: "5 - 7 tỷ", min: 5000000000, max: 7000000000 },
    { label: "Trên 7 tỷ", min: 7000000000, max: null },
];

const areaPresets = [
    { label: "Tất cả diện tích", min: null, max: null },
    { label: "Dưới 30 m²", min: 0, max: 30 },
    { label: "30 - 50 m²", min: 30, max: 50 },
    { label: "50 - 80 m²", min: 50, max: 80 },
    { label: "80 - 100 m²", min: 80, max: 100 },
    { label: "100 - 150 m²", min: 100, max: 150 },
    { label: "150 - 200 m²", min: 150, max: 200 },
    { label: "Trên 200 m²", min: 200, max: null },
];

const FiltersPanel: React.FC<FiltersPanelProps> = ({
    filters,
    onFiltersChange,
}) => {
    const [showFiltersDropdown, setShowFiltersDropdown] = useState(false);
    const [showPriceDropdown, setShowPriceDropdown] = useState(false);
    const [showAreaDropdown, setShowAreaDropdown] = useState(false);

    // Temp values for dropdowns
    const [tempPriceMin, setTempPriceMin] = useState<number | null>(null);
    const [tempPriceMax, setTempPriceMax] = useState<number | null>(null);
    const [tempAreaMin, setTempAreaMin] = useState<number | null>(null);
    const [tempAreaMax, setTempAreaMax] = useState<number | null>(null);
    const handleVerifiedChange = (checked: boolean) => {
        onFiltersChange({ ...filters, verified: checked });
    };

    const handleLandTypeChange = (landTypeId: number | null) => {
        onFiltersChange({ ...filters, landType: landTypeId });
    };

    const handleSearchChange = (value: string) => {
        onFiltersChange({ ...filters, searchQuery: value });
    };

    const handleClearFilters = () => {
        onFiltersChange({
            verified: false,
            landType: null,
            priceMin: null,
            priceMax: null,
            areaMin: null,
            areaMax: null,
            searchQuery: "",
        });
        setShowFiltersDropdown(false);
        setShowPriceDropdown(false);
        setShowAreaDropdown(false);
        setTempPriceMin(null);
        setTempPriceMax(null);
        setTempAreaMin(null);
        setTempAreaMax(null);
    };

    // Price dropdown handlers
    const handleOpenPriceDropdown = () => {
        setTempPriceMin(filters.priceMin);
        setTempPriceMax(filters.priceMax);
        setShowPriceDropdown(true);
    };

    const handleApplyPrice = () => {
        onFiltersChange({
            ...filters,
            priceMin: tempPriceMin,
            priceMax: tempPriceMax,
        });
        setShowPriceDropdown(false);
    };

    const handleResetPrice = () => {
        setTempPriceMin(null);
        setTempPriceMax(null);
    };

    const handlePricePreset = (min: number | null, max: number | null) => {
        setTempPriceMin(min);
        setTempPriceMax(max);
    };

    // Area dropdown handlers
    const handleOpenAreaDropdown = () => {
        setTempAreaMin(filters.areaMin);
        setTempAreaMax(filters.areaMax);
        setShowAreaDropdown(true);
    };

    const handleApplyArea = () => {
        onFiltersChange({
            ...filters,
            areaMin: tempAreaMin,
            areaMax: tempAreaMax,
        });
        setShowAreaDropdown(false);
    };

    const handleResetArea = () => {
        setTempAreaMin(null);
        setTempAreaMax(null);
    };

    const handleAreaPreset = (min: number | null, max: number | null) => {
        setTempAreaMin(min);
        setTempAreaMax(max);
    };

    // Count active filters
    const activeFiltersCount =
        (filters.verified ? 1 : 0) +
        (filters.landType !== null ? 1 : 0) +
        (filters.priceMin !== null || filters.priceMax !== null ? 1 : 0) +
        (filters.areaMin !== null || filters.areaMax !== null ? 1 : 0);

    // Format price for display
    const formatPriceDisplay = (price: number): string => {
        if (price >= 1000000000) {
            return `${(price / 1000000000).toFixed(1)} tỷ`;
        }
        return `${(price / 1000000).toFixed(0)} triệu`;
    };

    return (
        <div className="bg-white border-b border-gray-200 sticky top-0 z-50">
            {/* Search Bar */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <div className="flex flex-col lg:flex-row gap-3">
                    {/* Search Input */}
                    <div className="flex-1 flex gap-2">
                        <div className="flex-1 relative">
                            <svg
                                className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                />
                            </svg>
                            <input
                                type="text"
                                value={filters.searchQuery}
                                onChange={(e) =>
                                    handleSearchChange(e.target.value)
                                }
                                placeholder="Tìm kiếm địa chỉ, quận..."
                                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none text-sm"
                            />
                        </div>
                        <button className="hidden lg:block px-6 py-2.5 bg-red-500 hover:bg-red-600 text-white font-medium rounded-lg transition text-sm whitespace-nowrap">
                            Tìm kiếm
                        </button>
                    </div>

                    {/* View Map Button - Desktop */}
                    <button className="hidden lg:flex items-center gap-2 px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-medium rounded-lg transition text-sm whitespace-nowrap">
                        <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                            />
                        </svg>
                        Xem bản đồ
                    </button>
                </div>
            </div>

            {/* Filters Bar - Horizontal Scroll */}
            <div className="border-t border-gray-200 relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-x-auto scrollbar-hide -mb-[500px] pb-[500px]">
                    <div className="flex items-center gap-2 py-3 min-w-max">
                        {/* All Filters Dropdown */}
                        <div className="relative z-[120]">
                            <button
                                onClick={() =>
                                    setShowFiltersDropdown(!showFiltersDropdown)
                                }
                                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition text-sm font-medium text-gray-700 whitespace-nowrap"
                            >
                                <svg
                                    className="w-4 h-4"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                                    />
                                </svg>
                                Lọc
                                {activeFiltersCount > 0 && (
                                    <span className="flex items-center justify-center w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full">
                                        {activeFiltersCount}
                                    </span>
                                )}
                            </button>

                            {showFiltersDropdown && (
                                <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-lg shadow-xl border border-gray-200 py-4 px-4 z-[110]">
                                    <div className="flex justify-between items-center mb-4">
                                        <h3 className="font-semibold text-gray-900">
                                            Bộ lọc
                                        </h3>
                                        <button
                                            onClick={handleClearFilters}
                                            className="text-sm text-blue-600 hover:text-blue-800"
                                        >
                                            Xóa tất cả
                                        </button>
                                    </div>

                                    {/* Verified Toggle */}
                                    <div className="flex items-center justify-between py-2">
                                        <label className="text-sm font-medium text-gray-700">
                                            Tin xác thực
                                        </label>
                                        <button
                                            onClick={() =>
                                                handleVerifiedChange(
                                                    !filters.verified
                                                )
                                            }
                                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                                                filters.verified
                                                    ? "bg-green-500"
                                                    : "bg-gray-300"
                                            }`}
                                        >
                                            <span
                                                className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                                                    filters.verified
                                                        ? "translate-x-6"
                                                        : "translate-x-1"
                                                }`}
                                            />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Land Type Select */}
                        <select
                            value={filters.landType || ""}
                            onChange={(e) =>
                                handleLandTypeChange(
                                    e.target.value
                                        ? parseInt(e.target.value)
                                        : null
                                )
                            }
                            className={`px-4 py-2 border rounded-lg transition text-sm font-medium whitespace-nowrap outline-none cursor-pointer ${
                                filters.landType !== null
                                    ? "border-blue-500 bg-blue-50 text-blue-700"
                                    : "border-gray-300 text-gray-700 hover:bg-gray-50"
                            }`}
                        >
                            <option value="">Loại nhà đất</option>
                            {mockLandTypes.map((landType) => (
                                <option key={landType.id} value={landType.id}>
                                    {landType.name}
                                </option>
                            ))}
                        </select>

                        {/* Price Range Dropdown */}
                        <div className="relative z-[120]">
                            <button
                                onClick={handleOpenPriceDropdown}
                                className={`flex items-center gap-2 px-4 py-2 border rounded-lg transition text-sm font-medium whitespace-nowrap ${
                                    filters.priceMin !== null ||
                                    filters.priceMax !== null
                                        ? "border-blue-500 bg-blue-50 text-blue-700"
                                        : "border-gray-300 text-gray-700 hover:bg-gray-50"
                                }`}
                            >
                                Khoảng giá
                                <svg
                                    className="w-4 h-4"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M19 9l-7 7-7-7"
                                    />
                                </svg>
                            </button>

                            {showPriceDropdown && (
                                <>
                                    <div
                                        className="fixed inset-0 z-[100]"
                                        onClick={() =>
                                            setShowPriceDropdown(false)
                                        }
                                    />
                                    <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-lg shadow-2xl border border-gray-200 p-4 z-[110]">
                                        <div className="flex justify-between items-center mb-4">
                                            <h3 className="font-semibold text-gray-900">
                                                Khoảng giá
                                            </h3>
                                            <button
                                                onClick={() =>
                                                    setShowPriceDropdown(false)
                                                }
                                                className="text-gray-400 hover:text-gray-600"
                                            >
                                                <svg
                                                    className="w-5 h-5"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M6 18L18 6M6 6l12 12"
                                                    />
                                                </svg>
                                            </button>
                                        </div>

                                        {/* Price inputs */}
                                        <div className="mb-4">
                                            <label className="block text-sm text-gray-600 mb-2">
                                                Giá thấp nhất
                                            </label>
                                            <input
                                                type="text"
                                                placeholder="Từ"
                                                value={
                                                    tempPriceMin !== null
                                                        ? formatPriceDisplay(
                                                              tempPriceMin
                                                          )
                                                        : ""
                                                }
                                                readOnly
                                                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-gray-50"
                                            />
                                        </div>

                                        <div className="mb-4">
                                            <label className="block text-sm text-gray-600 mb-2">
                                                Giá cao nhất
                                            </label>
                                            <input
                                                type="text"
                                                placeholder="Đến"
                                                value={
                                                    tempPriceMax !== null
                                                        ? formatPriceDisplay(
                                                              tempPriceMax
                                                          )
                                                        : ""
                                                }
                                                readOnly
                                                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-gray-50"
                                            />
                                        </div>

                                        {/* Price range slider visualization */}
                                        <div className="mb-4 px-2">
                                            <div className="h-2 bg-teal-500 rounded-full"></div>
                                        </div>

                                        {/* Price presets */}
                                        <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
                                            {pricePresets.map((preset, idx) => (
                                                <label
                                                    key={idx}
                                                    className="flex items-center cursor-pointer hover:bg-gray-50 p-2 rounded"
                                                >
                                                    <input
                                                        type="radio"
                                                        name="pricePreset"
                                                        checked={
                                                            tempPriceMin ===
                                                                preset.min &&
                                                            tempPriceMax ===
                                                                preset.max
                                                        }
                                                        onChange={() =>
                                                            handlePricePreset(
                                                                preset.min,
                                                                preset.max
                                                            )
                                                        }
                                                        className="w-4 h-4 text-red-500 focus:ring-red-500"
                                                    />
                                                    <span className="ml-2 text-sm text-gray-700">
                                                        {preset.label}
                                                    </span>
                                                </label>
                                            ))}
                                        </div>

                                        {/* Action buttons */}
                                        <div className="flex gap-2 pt-3 border-t">
                                            <button
                                                onClick={handleResetPrice}
                                                className="flex-1 px-4 py-2 text-sm text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
                                            >
                                                Đặt lại
                                            </button>
                                            <button
                                                onClick={handleApplyPrice}
                                                className="flex-1 px-4 py-2 text-sm bg-red-500 text-white rounded-lg hover:bg-red-600"
                                            >
                                                Áp dụng
                                            </button>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>

                        {/* Area Dropdown */}
                        <div className="relative z-[120]">
                            <button
                                onClick={handleOpenAreaDropdown}
                                className={`flex items-center gap-2 px-4 py-2 border rounded-lg transition text-sm font-medium whitespace-nowrap ${
                                    filters.areaMin !== null ||
                                    filters.areaMax !== null
                                        ? "border-blue-500 bg-blue-50 text-blue-700"
                                        : "border-gray-300 text-gray-700 hover:bg-gray-50"
                                }`}
                            >
                                Diện tích
                                <svg
                                    className="w-4 h-4"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M19 9l-7 7-7-7"
                                    />
                                </svg>
                            </button>

                            {showAreaDropdown && (
                                <>
                                    <div
                                        className="fixed inset-0 z-[100]"
                                        onClick={() =>
                                            setShowAreaDropdown(false)
                                        }
                                    />
                                    <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-lg shadow-2xl border border-gray-200 p-4 z-[110]">
                                        <div className="flex justify-between items-center mb-4">
                                            <h3 className="font-semibold text-gray-900">
                                                Diện tích
                                            </h3>
                                            <button
                                                onClick={() =>
                                                    setShowAreaDropdown(false)
                                                }
                                                className="text-gray-400 hover:text-gray-600"
                                            >
                                                <svg
                                                    className="w-5 h-5"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M6 18L18 6M6 6l12 12"
                                                    />
                                                </svg>
                                            </button>
                                        </div>

                                        {/* Area inputs */}
                                        <div className="mb-4">
                                            <label className="block text-sm text-gray-600 mb-2">
                                                Diện tích tối thiểu
                                            </label>
                                            <input
                                                type="text"
                                                placeholder="Từ"
                                                value={
                                                    tempAreaMin !== null
                                                        ? `${tempAreaMin} m²`
                                                        : ""
                                                }
                                                readOnly
                                                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-gray-50"
                                            />
                                        </div>

                                        <div className="mb-4">
                                            <label className="block text-sm text-gray-600 mb-2">
                                                Diện tích tối đa
                                            </label>
                                            <input
                                                type="text"
                                                placeholder="Đến"
                                                value={
                                                    tempAreaMax !== null
                                                        ? `${tempAreaMax} m²`
                                                        : ""
                                                }
                                                readOnly
                                                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-gray-50"
                                            />
                                        </div>

                                        {/* Area range slider visualization */}
                                        <div className="mb-4 px-2">
                                            <div className="h-2 bg-teal-500 rounded-full"></div>
                                        </div>

                                        {/* Area presets */}
                                        <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
                                            {areaPresets.map((preset, idx) => (
                                                <label
                                                    key={idx}
                                                    className="flex items-center cursor-pointer hover:bg-gray-50 p-2 rounded"
                                                >
                                                    <input
                                                        type="radio"
                                                        name="areaPreset"
                                                        checked={
                                                            tempAreaMin ===
                                                                preset.min &&
                                                            tempAreaMax ===
                                                                preset.max
                                                        }
                                                        onChange={() =>
                                                            handleAreaPreset(
                                                                preset.min,
                                                                preset.max
                                                            )
                                                        }
                                                        className="w-4 h-4 text-red-500 focus:ring-red-500"
                                                    />
                                                    <span className="ml-2 text-sm text-gray-700">
                                                        {preset.label}
                                                    </span>
                                                </label>
                                            ))}
                                        </div>

                                        {/* Action buttons */}
                                        <div className="flex gap-2 pt-3 border-t">
                                            <button
                                                onClick={handleResetArea}
                                                className="flex-1 px-4 py-2 text-sm text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
                                            >
                                                Đặt lại
                                            </button>
                                            <button
                                                onClick={handleApplyArea}
                                                className="flex-1 px-4 py-2 text-sm bg-red-500 text-white rounded-lg hover:bg-red-600"
                                            >
                                                Áp dụng
                                            </button>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>

                        {/* Verified Badge (Mobile) */}
                        {filters.verified && (
                            <div className="flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-500 rounded-lg text-sm font-medium text-green-700 whitespace-nowrap">
                                <svg
                                    className="w-4 h-4"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                                Tin xác thực
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Mobile Action Buttons */}
            <div className="lg:hidden border-t border-gray-200">
                <div className="max-w-7xl mx-auto px-4 py-3 flex gap-2">
                    <button className="flex-1 px-4 py-2.5 bg-red-500 hover:bg-red-600 text-white font-medium rounded-lg transition text-sm">
                        Tìm kiếm
                    </button>
                    <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-medium rounded-lg transition text-sm">
                        <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                            />
                        </svg>
                        Bản đồ
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FiltersPanel;
